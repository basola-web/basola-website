import numpy as np,json,struct
from vtkmodules.vtkCommonCore import vtkPoints
from vtkmodules.vtkCommonDataModel import vtkCellArray,vtkPolyData
from vtkmodules.vtkFiltersCore import vtkQuadricDecimation, vtkCleanPolyData,vtkPolyDataNormals
from vtkmodules.util.numpy_support import numpy_to_vtk,numpy_to_vtkIdTypeArray,vtk_to_numpy
def simplify(v,f,target):
 points=vtkPoints();points.SetData(numpy_to_vtk(np.ascontiguousarray(v),deep=True))
 faces=vtkCellArray();faces.SetCells(len(f),numpy_to_vtkIdTypeArray(np.c_[np.full(len(f),3),f].astype(np.int64).ravel(),deep=True))
 m=vtkPolyData();m.SetPoints(points);m.SetPolys(faces)
 clean=vtkCleanPolyData();clean.SetInputData(m);clean.SetTolerance(.00002);clean.ConvertPolysToLinesOff();clean.ConvertLinesToPointsOff();clean.Update()
 dec=vtkQuadricDecimation();dec.SetInputConnection(clean.GetOutputPort());dec.SetTargetReduction(max(0,1-target/len(f)));dec.VolumePreservationOn();dec.Update()
 norm=vtkPolyDataNormals();norm.SetInputConnection(dec.GetOutputPort());norm.SetFeatureAngle(38);norm.SplittingOn();norm.Update()
 m=norm.GetOutput()
 if not m.GetNumberOfPolys():return v,f
 return vtk_to_numpy(m.GetPoints().GetData()).copy(),vtk_to_numpy(m.GetPolys().GetConnectivityArray()).copy().reshape(-1,3)
g={}
# Convert stored GLB display meshes to compact, metre-based local coordinates.
from pathlib import Path
from scipy.sparse.csgraph import connected_components
from scipy.sparse import coo_matrix
def load(name):
 data=Path('CAD/'+name+'.glb').read_bytes()
 size=struct.unpack_from('<I',data,12)[0]
 meta=json.loads(data[20:20+size])
 def array(i):
  a=meta['accessors'][i];b=meta['bufferViews'][a['bufferView']]
  return np.frombuffer(data,dtype='<f4' if a['componentType']==5126 else '<u4',offset=28+size+b['byteOffset'],count=b['byteLength']//4).reshape(-1,3)
 parts=[]
 for mesh in meta['meshes']:
  m=mesh['primitives'][0];p=array(m['attributes']['POSITION']).astype(float)
  parts.append((np.stack([-p[:,2],p[:,1]+1.19543,p[:,0]],1),array(m['indices']).astype(int)))
 return parts
container=load('Container')
v,f=load('Pyroplast01')[1]
v+=np.array([4.068,1.17457,.52043])
out=bytearray()
def emit(parts,target):
 vs=[];fs=[];off=0
 for pos,idx in parts:
  unique,indices=np.unique(idx.flatten(),return_inverse=True)
  vs.append(pos[unique]);fs.append(indices.reshape(-1,3)+off);off+=len(unique)
 pos,idx=np.vstack(vs),np.vstack(fs)
 pos,idx=simplify(pos,idx,target)
 assert np.isfinite(pos).all() and abs(pos).max()<3.27 and len(pos)<65536 and idx.max()<len(pos)
 out.extend(struct.pack('<II',len(pos),len(idx)))
 out.extend(np.rint(pos*10000).astype('<i2').tobytes());out.extend(idx.astype('<u2').tobytes())
 print(len(pos),len(idx),pos.min(0).round(3),pos.max(0).round(3))
shell,faces=container[0]
tri=shell[faces]
side=(tri[:,:,2].min(1)>1.11)&(tri[:,:,1].mean(1)>.006)&(tri[:,:,1].mean(1)<2.395)&(np.abs(tri[:,:,0].mean(1))<2.95)
roof=(tri[:,:,1].min(1)>2.38)&(abs(tri[:,:,0].mean(1))<2.898)&~side
for mask,n in [(~(side|roof),4550),(side,960),(roof,720)]:emit([(shell,faces[mask])],n)
for ids in [[1],[6],[2,3],[4,5]]:emit([container[i] for i in ids],2600 if len(ids)==1 else 410)
edges=coo_matrix((np.ones(f.size),(f.ravel(),np.roll(f,-1,axis=1).ravel())),shape=(len(v),len(v)))
count,labels=connected_components(edges,directed=False)
assert count==57
L=labels[f[:,0]]
for ids,target in [([45],2100),([5],2750),([8],1300),([j for j in range(count) if j not in [45,5,8]],5400)]:
 emit([(v,f[np.isin(L,ids)])],target)
# The display-mesh exports keep assembly order. Orient the horizontal spool
# and two inspection port components independently in the concept model.
def reference(name):
 return [(np.stack([v[:,2],v[:,1]-1.19543,-v[:,0]],1),f) for v,f in load('Referenzen/'+name)]
connector=reference('Kondensator-Verbindung')
port=reference('Produktauslass')
assert len(connector)==15 and len(port)==4
for ids,target in [([0,4],1100),([1,3],1200),([2],234),([11,12,13,14],1024)]:
 pieces=[]
 for i in ids:
  v,f=connector[i]
  v=(v-[.10004,.07817,-.30746])*1.5+[2.326,1.36,.53]
  pieces.append((v,f))
 emit(pieces,target)
for i,n in [(0,900),(3,290)]:
 v,f=port[i]
 x,y,z=(v-(v.min(0)+v.max(0))/2).T
 emit([(np.stack([-z,y,x],1)*1.8+[2.419,.566,.834 if i==0 else .807],f)],n)
Path('public/models/solid.bin').write_bytes(out)
