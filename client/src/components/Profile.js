import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'sonner';

const Profile =() => {

  const { loading, data } = ((response) => 
    {
		axios.get('http://localhost:3001/login', {
				headers: 
        {
					'Content-Type': 'application/json',
          data: response
				}
			})
			.then((res) => {
				console.log(response.data.USERNAME);
				setUsername(res.data.USERNAME);
			})
			.catch((error) => {
				console.error(error);
			});
	}, []);
  const USER = data?.USER || [];
  toast.info(JSON.stringify(data));

return (
    <header>
      <div className="container">
        <div className="jumbotron mt-5">
          <div className="col-sm-8 mx-auto">
            <h1 id="dash-title" className="text-center"> {}'s Dashboard</h1>
            <table id="table-dash">
                <thead>
                    <tr id="dash-table">
                        <th id="table-id">Service-ID:</th>
                        <th id="table-created">Date/Time: <i className="fa-regular fa-calendar-days" Style={"color: rgb(8, 85, 205);"}></i></th>
                        <th id="table-edit">Edit:</th>
                        <th id="table-delete">Delete:</th>
                    </tr>
                </thead>
            <tbody>
                <tr id="table-row">
                        <td>{data}</td>
                        <td>
                            {data}
                        </td>
                        {/* <td id="editt">
                            <a className="service-log" id="service-log" href={"/edit/" + $`id`}><i className="fa-solid fa-file-pen" Style={"color: rgb(236, 113, 22);"}></i></a>
                        </td>
                        <td id="delete">
                            <a className="delete-serviceLog" id="delete-serviceLog" data-id={$`id`}><i className="fa-solid fa-trash-can" Style={"color: rgb(194, 11, 11);"}></i></a>
                        </td> */}
                    </tr>
                </tbody>
            </table>
          </div>
        </div>
      </div>
    </header>
)};

export default Profile;