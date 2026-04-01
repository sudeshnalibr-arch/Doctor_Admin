export const endPoints = {
  auth: {
    signin: "/admin/auth/login",
    signup: "/admin/auth/register",
    logout: "/admin/logout",
    refreshToken: "/admin/refresh-token",

  },
  doctor: {
    list: "/admin/doctor/list",
    create: "/admin/doctor/create",
    update: "/admin/doctor/update",
    delete: "/admin/doctor/delete",
    details: "/admin/doctor/details/:id",
    department: "/admin/doctor/department",     // create department
    deleteDepartment: "/admin/department/delete",
    departmentList: "/admin/departments/list",
    departmentWiseDoctors: "/admin/departments/:id/doctors",
  },
    
    
    appointment: {
      list: "/admin/doctor/appointment/list",
      confirm: "/admin/doctor/appointment/:id",
      cancel: "/admin/doctor/appointment/cancelled/:id",
      apt: "/admin/doctor/appointment",

    },

    location: {
       create: "/admin/diagnostic/create",
      //  update: "/admin/diagnostic/update", // Base URL for update
      //  delete: "/admin/diagnostic/delete", // Base URL for delete
       search: "/diagnostic/nearby/",
    }
  };

export const collectionEndPoints = [

  endPoints.auth.signin,
  endPoints.auth.signup,
  endPoints.auth.refreshToken,
  endPoints.auth.logout,
  endPoints.doctor.create,
  endPoints.doctor.delete,
  endPoints.doctor.update,
  endPoints.doctor.details,
  endPoints.doctor.list,
  endPoints.doctor.department,
  endPoints.doctor.deleteDepartment,
  endPoints.doctor.departmentList,
  endPoints.doctor.departmentWiseDoctors,
  endPoints.appointment.apt,
  endPoints.appointment.cancel,
  endPoints.appointment.confirm,
  endPoints.appointment.list,

]
