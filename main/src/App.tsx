
import './App.css'
import EntrancePageGoldenWillows from './GoldenWillows/EntrancePageGoldenWillows.tsx'
import ProjectHighlights_Gold from './GoldenWillows/ProjectHighlights_Gold.tsx'
import NabarGoldenWillows from './components/NavbarGoldenWillows.tsx'
import LocationPage_Gold from './GoldenWillows/LocationPage_Gold.tsx';
import Location360_Gold from './GoldenWillows/Location360_Gold.tsx'
import ProjectStatus_Golden from './GoldenWillows/ProjectStatus_Golden.tsx'
import GalleryPageGolden from './GoldenWillows/GalleryPageGolden.tsx'
import GoldenWillowsLayout from './GoldenWillows/GoldenWillowsLayout.tsx'
import ProjectDetailsPage from './GoldenWillows/ProjectDetailsPage.tsx'
import { Routes, Route, useLocation } from 'react-router-dom'
import MainTowerPage from './GoldenWillows/Towers_Golden/MainTowerPage.tsx'
import FloorPage from './GoldenWillows/Towers_Golden/FloorPage.tsx'
import UnitPage from './GoldenWillows/Towers_Golden/UnitPage.tsx'
import JodiUnit from './GoldenWillows/Towers_Golden/JodiUnit.tsx'
import IrisFloorPage from './GoldenWillows/iris_tower/FloorPage.tsx'
import IrisUnitPage from './GoldenWillows/iris_tower/UnitPage.tsx'
import IrisJodiUnit from './GoldenWillows/iris_tower/JodiUnit.tsx'
import Jasmine from './components/project_detail/jasmine.tsx'
import Lavender from './components/project_detail/lavender.tsx'
import Acacia from './components/project_detail/asacia.tsx'
import Iris from './components/project_detail/iris.tsx';
import Aster from './components/project_detail/aster.tsx'
import Zenia from './components/project_detail/zenia.tsx'
import Marigold from './components/project_detail/marigold.tsx'

import Orchid from './components/project_detail/Orchid.tsx'
import FloorPlanPage from './components/project_detail/Floor_and_Unit/FloorPlanPage.tsx'
import UnitPlanPage from './components/project_detail/Floor_and_Unit/UnitPlanPage.tsx'
import JodiPage from './components/project_detail/Floor_and_Unit/JodiPlan.tsx'
// import MainTowerPlanPage from './components/project_detail/Floor_and_Unit/MainTowerPage.tsx'
import MayFlower from './components/project_detail/MayFlower.tsx'
import MayFlowerFloorPlanPage from './components/project_detail/Floor_and_Unit/MayFlowerFloorPlanPage.tsx'
import MayFlowerUnit from './components/project_detail/Floor_and_Unit/MayFlowerUnit.tsx'
import JodiMayFlower from './components/project_detail/Floor_and_Unit/JodiMayFlower.tsx';
import Walkthrough from './components/project_detail/Floor_and_Unit/Walkthrough.tsx'


function App() {
  const location = useLocation();

  const showNavbarGoldenWillows = ["/", "/project_highlights", "/location",
    "/project_status", "/projectdetails", "/Jasmine", "/Lavender", "/iris", "/Aster", 
    "/Zenia", "/Marigold", "/Acacia","/mayflower","/orchid"];

  const GoldenWillowsNav = showNavbarGoldenWillows.includes(location.pathname) || location.pathname.startsWith("/tower_goldenwillows/");
  return (
    <>

      <Routes>
        {/* GoldenWillows */}
        <Route path="/" element={<EntrancePageGoldenWillows />} />
        <Route path="/project_highlights" element={<ProjectHighlights_Gold />} />
        <Route path="/location" element={<LocationPage_Gold />} />
        <Route path="/location_360" element={<Location360_Gold />} />
        <Route path="/project_status" element={<ProjectStatus_Golden />} />
        <Route path="/gallery" element={<GalleryPageGolden />} />
        <Route path="/goldenwillowslayout" element={<GoldenWillowsLayout />} />
        <Route path="/projectdetails" element={<ProjectDetailsPage />} />
        <Route path="/Jasmine" element={<Jasmine />} />
        <Route path="/Lavender" element={<Lavender />} />
        <Route path="/Acacia" element={<Acacia />} />
        <Route path="/iris" element={<Iris />} />
        <Route path="/Aster" element={<Aster />} />
        <Route path="/Zenia" element={<Zenia />} />
        <Route path="/Marigold" element={<Marigold />} />

         <Route path="/orchid" element={<Orchid/>}/>
        <Route path="/mayflower" element={<MayFlower/>}/>
        <Route path="/walkthrough" element={<Walkthrough/>}/>
        <Route path="/walkthrough/:tower" element={<Walkthrough />} />

        

        <Route path="/tower_goldenwillows/:towerId" element={<MainTowerPage />} />
        <Route path="/acacia_floor/:id" element={<FloorPage />} />
        <Route path="/acacia_unit/:id" element={<UnitPage />} />
        <Route path="/acacia_jodi/:id" element={<JodiUnit />} />

        {/* Jasmine Tower */}
        <Route path="/jasmine_floor/:id" element={<FloorPage />} />
        <Route path="/jasmine_unit/:id" element={<UnitPage />} />
        <Route path="/jasmine_jodi/:id" element={<JodiUnit />} />

        {/* Lavender Tower */}
        <Route path="/lavender_floor/:id" element={<FloorPage />} />
        <Route path="/lavender_unit/:id" element={<UnitPage />} />
        <Route path="/lavender_jodi/:id" element={<JodiUnit />} />

        {/* Aster Tower */}
        <Route path="/aster_floor/:id" element={<FloorPage />} />
        <Route path="/aster_unit/:id" element={<UnitPage />} />
        <Route path="/aster_jodi/:id" element={<JodiUnit />} />

        {/* Zenia Tower */}
        <Route path="/zenia_floor/:id" element={<FloorPage />} />
        <Route path="/zenia_unit/:id" element={<UnitPage />} />
        <Route path="/zenia_jodi/:id" element={<JodiUnit />} />

        {/* Marigold Tower */}
        <Route path="/marigold_floor/:id" element={<FloorPage />} />
        <Route path="/marigold_unit/:id" element={<UnitPage />} />
        <Route path="/marigold_jodi/:id" element={<JodiUnit />} />

        <Route path="/iris_floor/:id" element={<IrisFloorPage />} />
        <Route path="/iris_unit/:id" element={<IrisUnitPage />} />
        <Route path="/iris_jodi/:id" element={<IrisJodiUnit />} />


         {/* <Route path="/goldenwillows_tower/:towerId" element={<MainTowerPlanPage/> }/> */}
        <Route path="/orchid_floor/:id" element={ <FloorPlanPage/>}/>
        <Route path="/orchid_unit/:id" element={<UnitPlanPage/>}/>
        <Route path="/orchid_jodi/:id" element={<JodiPage/>}/>


        <Route path="/mayflower_floor/:id" element={<MayFlowerFloorPlanPage/>}/>
        <Route path="/mayflower_unit/:id" element={<MayFlowerUnit/>}/>
         <Route path="/mayflower_jodi/:id" element={<JodiMayFlower/>}/>
      



      </Routes>
      {GoldenWillowsNav && <NabarGoldenWillows />}
    </>
  )
}

export default App
