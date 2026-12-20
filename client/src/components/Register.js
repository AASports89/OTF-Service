import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from "sonner";

const load = "Loading...";

const Register = () => {

  useEffect(() => {load});
  console.log(load);

  const [USERNAME, setUsername] = useState('');
  const [PASSWORD, setPassword] = useState('');
  const [FIRST_NAME, setFirstName] = useState('');
  const [LAST_NAME, setLastName] = useState('');
  const [APPOINTMENT, setAppointment] = useState('');

  const handleSignup = async (e) => {
    e.preventDefault();
    const unValue = (e) => setUsername(e.target.value);
    const pwValue = (e) => setPassword(e.target.value);
    const fnValue = (e) => setFirstName(e.target.value);
    const lnValue = (e) => setLastName(e.target.value);
    const apptValue = (e) => setAppointment(e.target.value);
    try {
      if (unValue === '' ||
          pwValue === '' ||
          fnValue === '' ||
          lnValue === '' || 
          apptValue === ''
        ) 
      {
        toast.warning("⛔❗| All Fields Are Required |❗⛔");
        return; 
      }

      const res = await axios.post("http://localhost:3001/register", {
        USERNAME: USERNAME,
        PASSWORD: PASSWORD,
        FIRST_NAME: FIRST_NAME,
        LAST_NAME: LAST_NAME,
        APPOINTMENT: APPOINTMENT
      });

      if (res.status === 201) {
        setUsername(""); 
        setPassword(""); 
        setFirstName("");
        setLastName("");
        setAppointment("");
        toast.success("...✅| New User Registered |✅...");
      }
    } catch (error) {
      console.error("⛔❗| User Registration Error |❗⛔", error);
      toast.error("⛔❗| User Registeration Error |❗⛔ " + error);
    }
  };

return (
        <div className="modal-dialog" id="register-modal" tabindex="-1" aria-labelledby="exampleModalLabel">
			    <div className="modal-content">
				    <div className="modal-header">
					    <h5 className="modal-title" id="exampleModalLabel"><i className="fa-solid fa-user-plus fa-lg"></i> <i> Register New User</i></h5>
				    </div>
				    <div className="modal-body">
					    <form className="content-containers container text-center mt-5" id="login" onSubmit={handleSignup}>
                <div className="input-group" id="login-un">
                  <label id="un_label" htmlFor="username"><i id="un_icon" className="fas fa-user"></i></label>
                  <input id="username" value={USERNAME} onChange={(e) => setUsername(e.target.value)} type="text" className="form-control username" name="username" placeholder="Username" required/>
						    </div>
                <div className="input-group" id="login-pw">
                  <label id="pw_label" htmlFor="password"><i id="pw_icon" className="fas fa-lock"></i></label>
                  <input id="password" value={PASSWORD} onChange={(e) => setPassword(e.target.value)} type="password" className="form-control" name="password" placeholder="*******" required/>
						    </div>
                <div className="input-group" id="login-un">
                  <label id="un_label" htmlFor="name"><i id="name_icon" className="fa-solid fa-id-badge"></i></label>
                  <input id="first_name" value={FIRST_NAME} onChange={(e) => setFirstName(e.target.value)} type="text" className="form-control" name="first_name" placeholder="First Name" required/>
						    </div>
                <div className="input-group" id="login-un">
                  <label id="un_label" htmlFor="name"><i id="name_icon" className="fa-regular fa-id-badge"></i></label>
                  <input id="last_name" value={LAST_NAME} onChange={(e) => setLastName(e.target.value)} type="text" className="form-control" name="last_name" placeholder="Last Name" required/>
						    </div>
                <div className="card-title" id="vehicle-info"><i id="driver_icon" className="fa-solid fa-calendar-days"></i> | <b>Service Appointment Date & Time</b> | <i id="driver_icon" className="fa-solid fa-calendar-days"></i></div>
                <div className="input-group" id="appointment">
                    <input value={APPOINTMENT} id="scheduled_time" type="datetime-local" className="form-control border rounded" placeholder="01/01/2026" name="scheduled_time" required/>
                </div>
                {/* <div className="input-group" id="login-un">
                  <input id="is_admin" value={IS_ADMIN} onChange={(e) => setIsAdmin(e.target.value)} type="checkbox" className="form-check-input" required/>
                  <label className='form-check-label' id="un_label" for="is_admin"><i id="name_icon" className="fa-brands fa-black-tie"></i></label>
						    </div> */}
						    <div className="modal-footer">
								  <button type="submit" id="register-user" className="btn btn-primary" Style={{cursor: 'pointer'}}>
									  Register User
								   </button>
                  <Link id="close-btn" className="btn btn-secondary" type="button" to={'/'}>
                    Close
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </div>
  )};

export default Register;