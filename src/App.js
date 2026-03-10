// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Splash from "./Agent/Splash";
import Login from "./Agent/Login"
import AgentDashboard from './Agent/AgentDashboard'
import Sidebar from "./Agent/Sidebar";
import AgentTask from './Agent/AgentTask'
import AgentCrm from './Agent/AgentCrm'
import AgentSearch from './Agent/AgentSearch'
import AgentContact from './Agent/AgentContact'
import AgentOpenlead from './Agent/AgentOpenlead'
import AgentPropertyDetails from './Agent/AgentPropertyDetails '
import AgentProfile from './Agent/AgentProfile'
import AgentBillingSummary from './Agent/AgentBillingSummary'
import AgentRatindsandReviews from './Agent/AgentRatindsandReviews'
import BuilderPartnership from './Agent/BuilderPartnership'
import Achivement from './Agent/Achivement'
import PersonlInformatiom from './Agent/PersonalInformatiom'
import ProfessionalIds from './Agent/ProfessionalIds'
import BankingInformation from './Agent/BankingInformation'
import MangerUser from './Agent/ManageUser'
import ChangePassword from './Agent/ChangePassword'
import HelpandSupport from './Agent/HelpandSupport'
import Faq from './Agent/Faq'
import ContactSupport from './Agent/ContactSupport'
import ForgetPassword from './Agent/ForgetPassword'
import Upgrade from './Agent/Upgrade'
import RegistrationLeads from './Agent/RegistrationLeads'
import PropertySearch from './Agent/PropertySearch'
import PropertyDetails from './Agent/PropertyDetails'
import Notification from "./Agent/Notification";
import RegistrationSettings from './Agent/RegistrationSettings'
import AgentViewBuilder from "./Agent/AgentViewBuilder"
import NotificationImg from './Agent/NotificationImg';
import AgentLogin from './Agent/AgentLogin'
import AgentRegistration from './Agent/AgentRegistration'
import AgentProfileforAdminview from './Agent/AgentProfileforAdminview'

// Agency Screens
import AgencyDashboard from './Agency/AgencyDashBoard'
import AgencyLeftNav from './Agency/Common/AgencyLeftNav'
import AgencyTopNav from './Agency/Common/AgencyTopNav'
import AgencyTask from './Agency/AgencyTask'
import AgencyCrm from './Agency/AgencyCrm'
import AgencySearch from './Agency/AgencySearch'
import AgencyContact from './Agency/AgencyContact'
import AgencyOpenlead from './Agency/AgencyOpenlead'
import AgencyPropertyDetails from './Agency/AgencyPropertyDetails'
import AgencyProperty from './Agency/AgencyProperty'
import AgencyRegistrationLeads from './Agency/AgencyRegistrationLeads'
import AgencyProfile from './Agency/AgencyProfile'
import AgencyBillingSummary from './Agency/AgencyBillingSummary'
import AgencyProfessionalIDs from './Agency/AgencyProfessionalIds'
import AgencyBankingInformation from './Agency/AgencyBankingInformation'
import AgencyPersonalInformation from './Agency/AgencyPersonalInformation'
import AgencyManageUser from './Agency/AgencyManageusers'
import AgencyAchivement from './Agency/AgencyAchivements'
import AgencyBuilderPartnership from './Agency/AgencyBuilderPartnership'
import AgencyRatingsandReviews from './Agency/AgencyRatingsandReviews'
import AgencyChangePassword from './Agency/AgencyChangePassword'
import AgencyHelpandSupport from './Agency/AgencyHelpandSupport'
import AgencyFaq from './Agency/AgencyFaq'
import AgencyContactSupport from './Agency/AgencyContactSupport'
import AgencyForgetPassword from './Agency/AgencyForgotPassword'
import AgencyUpgrade from './Agency/AgencyUpgrade'
import AgencyPropertSearch from "./Agency/AgencyPropertySearch"
import AgencyLogin from './Agency/AgencyLogin'
import AgencyRegistration from './Agency/AgencyRegistration'
import AgencyProfileforAdminView from './Agency/AgencyProfileforAdminview'






// Builder Screens
import BuilderSplashScreen from "./builder/components/Auth/SplashScreen";
import BuilderRoleSelection from "./builder/components/Auth/RoleSelection";
import BuilderDashboard from "./builder/components/Dashboard";
import BuilderCRM from "./builder/components/CRM";
import BuilderCRMOpenLead from "./builder/components/CRMOpenLead";
import BuilderAccountSettings from "./builder/components/AccountSettings"
import BuilderManageProject from "./builder/components/Account Settings/ManageProject";
import BuilderPersonalIDs from "./builder/components/Account Settings/PersonalIDs";
import BuilderBankingInformation from "./builder/components/Account Settings/BankingInformation";
import BuilderPersonalInformation from "./builder/components/Account Settings/PersonalInformation";
import BuilderManageUsers from "./builder/components/Account Settings/ManageUsers";
import BuilderHelpSupport from "./builder/components/Account Settings/HelpSupport"
import BuilderFAQAccordion from "./builder/components/Account Settings/FAQAccordion";
import BuilderContactSupport from "./builder/components/Account Settings/ContactSupport";
import BuilderAddProject from "./builder/components/Account Settings/AddProject";
import BuilderPushNotification from "./builder/components/PushNotification";
import BuilderSubscriptionPackages from "./builder/components/Account Settings/SubscriptionPackages";
import BuilderChangePassword from "./builder/components/Account Settings/ChangePassword";
import BuilderForgotPassword from "./builder/components/Account Settings/ForgotPassword";
import BuilderLogin from "./builder/components/Auth/BuilderLogin";
import BuilderRegister from "./builder/components/Auth/BuilderRegister";
import BuilderBillingSummary from "./builder/components/Account Settings/BillingSummary";
import BuilderAchivements from "./builder/components/Account Settings/Achivements";
import BuilderRatings from "./builder/components/Account Settings/RatingsReviews";
import BuilderPartnership1 from "./builder/components/Account Settings/BuilderPartnership";
import BuilderTaskManager from "./builder/components/TaskManager";
import BuilderContact from "./builder/components/Contact";
import BuilderNotifications from "./builder/components/Notification";
import BuilderRegistrationLead from "./builder/components/RegistrationLead";
import BuilderProjectDetails from "./builder/components/Account Settings/ProjectDetails";
import BuilderRegisterSettings from "./builder/components/Account Settings/RegisterSettings";
import BuilderProfileforAdminview from './builder/components/BuilderProfileforAdminview'

// admin 



import AdminCRMOpenLead from "./Admin/components/CRMOpenLead";
import AdminPopularBuilder from "./Admin/components/PopularBuilder"
import AdminPopularAgents from "./Admin/components/PopularAgents"
import AdminPopularAgencies from "./Admin/components/PopularAgencies"
import AdminPopularProjects from "./Admin/components/PopularProjects"
import AdminPopularLocations from "./Admin/components/PopularLocations"
import AdminPopularpropertytypes from "./Admin/components/Popularpropertytypes"
import AdminPopularcommunitytypes from "./Admin/components/Popularcommunitytypes"
import AdminPopularPropertySpecs from "./Admin/components/Popularpropertyspecs";
import Adminmanageuser from "./Admin/components/Webadminmanageuser"
import AdminNotification from "./Admin/components/Notificationswebadmin"
import AdminTaskScreen from "./Admin/components/TaskScreenwebadmin"
import Adminwebsubscriptionmonthly from "./Admin/components/Adminwebsubscriptionmonthly"
import AdminPushNotification from  "./Admin/components/PushNotification"
import AdminPushNotificationReports from "./Admin/components/PushNotificationReports"

import AdminChangePassword from "./Admin/components/Account Settings/ChangePassword"
import AdminFAQAccordion from "./Admin/components/Account Settings/FAQAccordion"
import AdminForgotPassword from "./Admin/components/Account Settings/ForgotPassword"
import AdminHelpSupport from "./Admin/components/Account Settings/HelpSupport"
import AdminPersonalinformation from "./Admin/components/Account Settings/PersonalInformation"
import Admindashboard from "./Admin/components/Webadmindashboard"
import Adminaddcrm from "./Admin/components/Webadminaddcrm"
import Adminprofile from "./Admin/components/Webadminprofile"
import Adminbillingsummary1 from "./Admin/components/Webadminbillingsummary"
import Admincontact from "./Admin/components/Webadmincontact"
import AdminForgotpassword from "./Admin/components/AdminForgotpassword"
import ScrollToTop from "./builder/components/ScrollToTop";
import Adminagentandagency from "./Admin/components/Adminagentandagency"
import AdminBuilderpopup from "./Admin/components/AdminBuilderpopup"
import AdminLogin from './Admin/components/AdminLogin'
import Adminregistration from './Admin/components/Adminregistration'
function App() {
  return (
    <Router>
      <ScrollToTop /> 
     
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/AgentDashboard" element={<AgentDashboard />} />
        <Route path="/Sidebar" element={<Sidebar />} />
        <Route path="/AgentTask" element={<AgentTask />} />
        <Route path="/AgentCrm" element={<AgentCrm />} />
        <Route path="/AgentSearch" element={<AgentSearch />} />
        <Route path="/AgentContact" element={<AgentContact />} />
        <Route path="/AgentOpenlead" element={<AgentOpenlead />} />
        <Route path="/AgentPropertyDetails" element={<AgentPropertyDetails />} />
        <Route path="/AgentProfile" element={< AgentProfile />} />
        <Route path="/AgentBillingSummary" element={< AgentBillingSummary />} />
        <Route path="/AgentRatindsandReviews" element={< AgentRatindsandReviews />} />
        <Route path="/BuilderPartnership" element={<BuilderPartnership />} />
        <Route path="/Achivement" element={<Achivement />} />
        <Route path="/PersonlInformatiom" element={<PersonlInformatiom />} />
        <Route path="/ProfessionalIds" element={<ProfessionalIds />} />
        <Route path="/BankingInformation" element={< BankingInformation />} />
        <Route path="/MangerUser" element={<MangerUser />} />
        <Route path="ChangePassword" element={<ChangePassword />} />
        <Route path="HelpandSupport" element={<HelpandSupport />} />
        <Route path="Faq" element={<Faq />} />
        <Route path="ContactSupport" element={<ContactSupport />} />
        <Route path="ForgetPassword" element={<ForgetPassword />} />
        <Route path="Upgrade" element={<Upgrade />} />
        <Route path="RegistrationLeads" element={<RegistrationLeads />} />
        <Route path="PropertySearch" element={<PropertySearch />} />
        <Route path="PropertyDetails" element={<PropertyDetails />} />
        <Route path="Notification" element={<Notification />} />
        <Route path="RegistrationSettings" element={<RegistrationSettings />} />
        <Route path="AgentViewBuilder" element={<AgentViewBuilder />} />
        <Route path="NotificationImg" element={<NotificationImg />} />
        <Route path="AgentLogin" element={<AgentLogin />} />
        <Route path="AgentRegistration" element={<AgentRegistration/>} />
        <Route path="AgentProfileforAdminview" element={<AgentProfileforAdminview/>} />
        



        {/* Agency Screens */}
        <Route path="AgencyDashboard" element={<AgencyDashboard />} />
        <Route path="AgencyLeftNav" element={<AgencyLeftNav />} />
        <Route path="AgencyTopNav" element={<AgencyTopNav />} />
        <Route path="AgencyTask" element={<AgencyTask />} />
        <Route path="AgencyCrm" element={<AgencyCrm />} />
        <Route path="AgencySearch" element={<AgencySearch />} />
        <Route path="AgencyContact" element={<AgencyContact />} />
        <Route path="AgencyOpenlead" element={<AgencyOpenlead />} />
        <Route path="AgencyPropertyDetails" element={<AgencyPropertyDetails />} />
        <Route path="AgencyProperty" element={<AgencyProperty />} />
        <Route path="AgencyRegistrationLeads" element={<AgencyRegistrationLeads />} />
        <Route path="AgencyProfile" element={<AgencyProfile />} />
        <Route path="AgencyBillingSummary" element={<AgencyBillingSummary />} />
        <Route path="AgencyProfessionalIDs" element={<AgencyProfessionalIDs />} />
        <Route path="AgencyBankingInformation" element={<AgencyBankingInformation />} />
        <Route path="AgencyPersonalInformation" element={<AgencyPersonalInformation />} />
        <Route path="AgencyManageUser" element={<AgencyManageUser />} />
        <Route path="AgencyAchivement" element={<AgencyAchivement />} />
        <Route path="AgencyBuilderPartnership" element={<AgencyBuilderPartnership />} />
        <Route path="AgencyRatingsandReviews" element={<AgencyRatingsandReviews />} />
        <Route path="AgencyChangePassword" element={<AgencyChangePassword />} />
        <Route path="AgencyHelpandSupport" element={<AgencyHelpandSupport />} />
        <Route path="AgencyFaq" element={<AgencyFaq />} />
        <Route path="AgencyContactSupport" element={<AgencyContactSupport />} />
        <Route path="AgencyForgetPassword" element={<AgencyForgetPassword />} />
        <Route path="AgencyUpgrade" element={<AgencyUpgrade />} />
        <Route path="AgencyPropertySearch" element={<AgencyPropertSearch />} />
        <Route path="AgencyLogin" element={<AgencyLogin />} />
        <Route path="AgencyRegistration" element={<AgencyRegistration />} />
        <Route path="AgencyProfileforAdminView" element={<AgencyProfileforAdminView />} />


        {/* Builder Screens */}


        <Route path="/builder-dashboard" element={<BuilderDashboard />} />
        <Route path="/builder-crm" element={<BuilderCRM />} />
        <Route path="/builder-profile" element={<BuilderAccountSettings />} />
        <Route path="/builder-open-lead/:id" element={<BuilderCRMOpenLead />} />
        <Route path="/builder-manageproject" element={<BuilderManageProject />} />
        <Route path="/builder-personal-id" element={<BuilderPersonalIDs />} />
        <Route path="/builder-banking-information" element={<BuilderBankingInformation />} />
        <Route path="/builder-personal-information" element={<BuilderPersonalInformation />} />
        <Route path="/builder-manage-user" element={<BuilderManageUsers />} />
        <Route path="/builder-help-support" element={<BuilderHelpSupport />} />
        <Route path="/builder-FAQ" element={<BuilderFAQAccordion />} />
        <Route path="/builder-contact" element={<BuilderContactSupport />} />
        <Route path="/builder-addproject" element={<BuilderAddProject />} />
        <Route path="/builder-pushnotification" element={<BuilderPushNotification />} />
        <Route path="/builder-subscription" element={<BuilderSubscriptionPackages />} />
        <Route path="/builder-change-password" element={<BuilderChangePassword />} />
        <Route path="/builder-forgot-password" element={<BuilderForgotPassword />} />
        <Route path="/BuilderLogin" element={<BuilderLogin />} />
        <Route path="/BuilderRegister" element={<BuilderRegister />} />
        <Route path="/builder-BillingSummary" element={<BuilderBillingSummary />} />
        <Route path="/builder-Achivements" element={<BuilderAchivements />} />
        <Route path="/builder-Ratings-and-Reviews" element={<BuilderRatings />} />
        <Route path="/Builder-Partnership" element={<BuilderPartnership1 />} />
        <Route path="/builder-task" element={<BuilderTaskManager />} />
        <Route path="/builder-contacts" element={<BuilderContact />} />
        <Route path="/builder-notification" element={<BuilderNotifications />} />
        <Route path="/builder-RegistrationLeads" element={<BuilderRegistrationLead />} />
        <Route path="/builder-projectdetails" element={<BuilderProjectDetails />} />
        <Route path="/builder-registration-settings" element={<BuilderRegisterSettings />} />
 <Route path="/BuilderProfileforAdminview" element={<BuilderProfileforAdminview />} />

         {/* Admin Screens */}


         <Route path="/adminbillingsummary" element={<Adminbillingsummary1/>} />
                         <Route path="/adminprofile" element={<Adminprofile/>} />
                         <Route path="/TaskScreenwebadmin" element={<AdminTaskScreen />} />
                         <Route path="/Notificationwebadmin" element={<AdminNotification />} />
                         <Route path="/AdminPushNotification" element={<AdminPushNotification />} />
                         <Route path="/ Personalinformation" element={< AdminPersonalinformation />} />
                         <Route path="/PopularBuilder" element={<AdminPopularBuilder />} />
                         <Route path="/PopularAgents" element={<AdminPopularAgents />} />
                         <Route path="/PopularAgencies" element={<AdminPopularAgencies />} />
                         <Route path="/PopularProjects" element={<AdminPopularProjects />} />
                         <Route path="/PopularLocations" element={<AdminPopularLocations />} />
                         <Route path="/Popularpropertytypes" element={<AdminPopularpropertytypes />} />
                         <Route path="/Popularcommunitytypes" element={<AdminPopularcommunitytypes />} />
                         <Route path="/PopularPropertySpecs" element={<AdminPopularPropertySpecs />} />
                         <Route path="/Webadmindashboard" element={<Admindashboard/>} />
                         <Route path="/PushNotificationReports" element={<AdminPushNotificationReports/>} />
                         <Route path="/Webadminmanageuser" element={<Adminmanageuser/>} />
                       
                         <Route path="/AdminChangePassword" element={<AdminChangePassword/>} />
                         <Route path="/AdminFAQAccordion" element={<AdminFAQAccordion/>} />
                         <Route path="/AdminForgotpassword" element={<AdminForgotpassword/>} />
                         <Route path="/AdminHelpSupport" element={<AdminHelpSupport/>} />
                         <Route path="/Webadminaddcrm" element={<Adminaddcrm/>} />
                         <Route path="/Webadmincontact" element={<Admincontact/>} />
                         <Route path="/Adminwebsubscriptionmonthly" element={<Adminwebsubscriptionmonthly/>} />
                         <Route path="/Adminagentandagency" element={<Adminagentandagency/>} />
                         <Route path="/AdminLogin" element={<AdminLogin/>} />
                         
                            <Route path="/Adminregistration" element={<Adminregistration/>} />
                                                  <Route path="/AdminBuilderpopup" element={<AdminBuilderpopup/>} />


      </Routes>
     
    </Router>
  );
}

export default App;
