"""Optional: rebuild display meshes using the two original CAD revisions only.
Run from the repository root with the condenser and shredder STEP paths.
"""
import numpy as np,struct,sys,hashlib,tempfile,cadquery as cq
from pathlib import Path
from OCP.BRepBndLib import BRepBndLib
from OCP.Bnd import Bnd_Box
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
def tessellate(n,path):
 # Roundtrip through BREP to preserve the same indexing used for group selection.
 with tempfile.TemporaryDirectory() as tmp:
  brep=str(Path(tmp)/'model.brep')
  cq.importers.importStep(str(path)).val().exportBrep(brep)
  assembly=cq.Shape.importBrep(brep)
 solids=assembly.Solids()
 if len(solids)!=(64 if n==412 else 484):raise ValueError('Unexpected assembly structure')
 for i,solid in enumerate(solids):
  bounds=Bnd_Box();BRepBndLib.Add_s(solid.wrapped,bounds,False)
  if n==412 and i in range(9,45):continue
  if n==425 and np.subtract(bounds.Get()[3:],bounds.Get()[:3]).max()<64:continue
  vertices,faces=solid.tessellate(.012,.47)
  yield i,np.array([v.toTuple() for v in vertices]),np.array(faces,dtype=int)

if len(sys.argv)!=3:raise SystemExit('python tools/cad.py condenser.step shredder.step')
revisions=['4938ae0800f6579d72def5a0fc13e312ef331562498fd354494e38b407a8bd54', '42a3ee14fe6939093f82ecdb3b18de34271a30d03e710db5fb0b18aefa9e5eb5']
g={}
for n,path,digest in zip([412,425],map(Path,sys.argv[1:]),revisions):
 if hashlib.sha256(path.read_bytes()).hexdigest()!=digest:raise ValueError('CAD revision changed. Review solid IDs before conversion.')
 for i,v,f in tessellate(n,path):
  if n==412:
   if i==8:continue
   k=0 if i<=7 or 45<=i<=55 else 1 if i==58 else 2 if i==60 else 3
   target=2000 if i==58 else 1400 if i==60 else 230 if i in range(45,56) else 180
  else:
   if i in [277,290,294,301,312] or i>432:continue
   k=4
   if i in (189,190,191):k=5
   elif 4<=i<=33 or i==187:k=6
   elif 34<=i<=61 or i==188:k=7
   elif 227<=i<=243:k=8 if i in [229,230,231,238] else 4
   elif 244<=i<=268:k=9
   elif 269<=i<=276 or i==315:k=10
   elif 316<=i<=379:k=11
   elif i>=420:k=12
   target=130 if k in [6,7] else 1050 if k==8 else 80 if k==11 else 100 if k==4 else 180
  if len(f)>target:v,f=simplify(v,f,target)
  if k in (6,7):v-=np.array([55 if k==6 else -55,-5,0])
  if k==1:v-=np.array([0,90,30])
  g.setdefault(k,[]).append((v,f))
with open('public/models/parts.bin','wb') as out:
 for k,items in sorted(g.items()):
  vs=[];fs=[];off=0
  for v,f in items:vs.append(v);fs.append(f+off);off+=len(v)
  v=np.vstack(vs);f=np.vstack(fs)
  assert f.max()<65535 and abs(v).max()<1024
  print(k,len(items),len(v),len(f))
  out.write(struct.pack('<III',k,len(v),len(f)))
  out.write(np.rint(v*32).astype('<i2').tobytes());out.write(f.astype('<u2').tobytes())
