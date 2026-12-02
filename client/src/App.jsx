import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Login from './components/Login'
import Register from './components/Register'
import Myhouses from './components/Myhouses'
import AdminDashboard from './components/Admin/AdminDashboard'
import Adminsettings from './components/Admin/Adminsettings'
import Adminhouses from './components/Admin/Adminhouses'
import Adminpayments from './components/Admin/Adminpayments'
import AdminDelete from './components/Admin/AdminDelete'
import HousesDelete from './components/Admin/HousesDelete'
import HousesEdit from './components/Admin/HousesEdit'
import TenantSidebar from './components/Tenant/TenantSidebar'
import TenantHouses from './components/Tenant/TenantHouses'
import TenantsApply from './components/Tenant/TenantsApply'
import TenantRent from './components/Tenant/TenantRent'
import TenantSettings from './components/Tenant/TenantSettings'

const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/myhouses' element={<Myhouses/>}/>
        <Route path='/admindashboard' element={<AdminDashboard/>}/>
        <Route path='/adminsettings' element={<Adminsettings/>}/>
        <Route path='/adminhouses' element={<Adminhouses/>}/>
        <Route path='/adminpayments' element={<Adminpayments/>}/>
        <Route path='/admindelete/:id' element={<AdminDelete/>}/>
        <Route path='/housesdelete/:id' element={<HousesDelete/>}/>
        <Route path='/housesedit/:id' element={<HousesEdit/>}/>
        <Route path='tenantsidebar' element={<TenantSidebar/>}/>
        <Route path='/tenanthouses' element={<TenantHouses/>}/>
        <Route path='/tenantsapply/:id' element={<TenantsApply/>}/>
        <Route path='/tenantrent/:id' element={<TenantRent/>}/>
        <Route path='/tenantsetting' element={<TenantSettings/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
