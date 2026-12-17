// import React from 'react'
// import Ordertracking from './Phase 3/Ordertracking.js'
// import Chip from './Phase 3/Chip.js'
// import Demo from './Phase 3/Demo.js'
// import MongoData from './Phase 3/MongoData.js'
// import Form from './Phase 3/Form.js'
// import DataSharing from './Phase 3/DataSharing.js'
import MiniEcommerce from './MERN Test/MiniEcommerce.js'
import React, { useState } from 'react';
import AdminPage from './MERN Test/AdminPage'; 

function App() {
  const [currentView, setCurrentView] = useState('user');

   const styles = {
    appWrapper: {
      minHeight: '100vh',
      width: '100%',
      margin: 0,
      padding: 0,
      boxSizing: 'border-box',
      backgroundImage: `url("https://lens.usercontent.google.com/banana?agsi=CmdnbG9iYWw6OjAwMDA1NWNmZWM3MDAyNmQ6MDAwMDAwZWI6MTozZmJlY2VmYjk4N2YzODIzOjAwMDA1NWNmZWM3MDAyNmQ6MDAwMDA1NzVlYmMwMzM2ODowMDA2NjJjZDk5ZjBlYTRmEAIYASIKaW1hZ2UvanBlZw==")`, 
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      backgroundAttachment: 'fixed',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },

    navbar: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '15px 40px',
      background: 'linear-gradient(90deg, #1e293b 0%, #0f172a 100%)',
      color: '#fff',
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
    },
    brand: {
      fontSize: '22px',
      fontWeight: 'bold',
      letterSpacing: '0.5px',
      margin: 0,
    },
    navGroup: {
      display: 'flex',
      gap: '12px',
    },
    navBtn: (isActive) => ({
      padding: '10px 22px',
      fontSize: '15px',
      fontWeight: '600',
      cursor: 'pointer',
      border: 'none',
      borderRadius: '8px',
      backgroundColor: isActive ? '#3b82f6' : 'rgba(255,255,255,0.1)',
      color: '#fff',
      transition: 'all 0.2s ease',
      boxShadow: isActive ? '0 2px 8px rgba(59, 130, 246, 0.5)' : 'none',
    }),
    mainContent: {
      width: '100%',
      padding: '30px 40px',
      boxSizing: 'border-box',
    },
  };

  return (
    <div style={styles.appWrapper}>
      <header style={styles.navbar}>
       <center></center> <h1 style={styles.brand}>🛒 Mini E-Commerce</h1>
        <div style={styles.navGroup}>
          <button
            style={styles.navBtn(currentView === 'user')}
            onClick={() => setCurrentView('user')}
          >
            Customer Store
          </button>
          <button
            style={styles.navBtn(currentView === 'admin')}
            onClick={() => setCurrentView('admin')}
          >
            Admin Dashboard
          </button>
        </div>
      </header>

      <main style={styles.mainContent}>
        {currentView === 'user' ? <MiniEcommerce /> : <AdminPage />}
      </main>
    </div>
  );
}

export default App;


// const App = () => {
//   return (
//     <div>
//      {/* <center> <h1>Order Tracking</h1></center> */}
//      {/* <DataSharing/> */}
//      <MiniEcommerce/>
//      {/* <Form/> */}
     
//      {/* <MongoData/> */}
//   {/* <Ordertracking/> */}
// {/* <Chip/> */}
// {/* <Demo/> */}
//   </div>
//   )
// }

// export default App






// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import {Container,Box,Card,CardContent,Typography,TextField,Chip,Stack, Divider,Grid} from '@mui/material';
// const STAGES = ['Confirmed', 'In Transit', 'Out Of Delivery', 'Delivered'];
// function Tracker() {
//   const [orders, setOrders] = useState([]);
//   const [search, setSearch] = useState('');
//   useEffect(() => {
//     axios
//       .get('http://localhost:5000/data')
//       .then((res) => setOrders(res.data))
//       .catch((err) => console.error(err));
//   }, []);
//   const filteredOrders = orders.filter((item) => {
//     const query = search.toLowerCase().trim();
//     return (
//       item.orderID.toString().includes(query) ||
//       item.OrderStatus.toLowerCase().includes(query)
//     );
//   });
//   return (
//     <Container maxWidth="md" sx={{ py: 5 }}>
//       <Box sx={{ textAlign: 'center', mb: 4 }}>
//         <Typography variant="h5" fontWeight={600} gutterBottom>
//           Order Tracker
//         </Typography>
//         <TextField
//           size="small"
//           placeholder="Enter Order ID or Status..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           sx={{ width: { xs: '100%', sm: 400 }, mt: 1 }}
//         />
//       </Box>
//       <Stack spacing={2.5}>
//         {filteredOrders.map(
//           ({
//             orderID,
//             OrderName,
//             OrderLocation,
//             OrderStatus,
//             OrderPayment,
//             OrderPrice,
//             OrderContact,
//           }) => {
//             const currentStep = STAGES.findIndex(
//               (s) => s.toLowerCase() === OrderStatus.toLowerCase().trim()
//             );

//             return (
//               <Card key={orderID} variant="outlined" sx={{ borderRadius: 2 }}>
//                 <CardContent sx={{ p: 3 }}>
//                   <Grid container justifyContent="space-between" alignItems="center" spacing={1}>
//                     <Grid item>
//                       <Typography variant="subtitle1" fontWeight={600}>
//                         Order {orderID} — {OrderName}
//                       </Typography>
//                       <Typography variant="body2" color="text.secondary">
//                         Location: {OrderLocation} | Contact: {OrderContact}
//                       </Typography>
//                     </Grid>

//                     <Grid item>
//                       <Chip
//                         label={`₹${OrderPrice} • ${OrderPayment}`}
//                         size="small"
//                         variant="outlined"
//                       />
//                     </Grid>
//                   </Grid>
//                   <Divider sx={{ my: 2.5 }} />
//                   <Box
//                     sx={{
//                       display: 'flex',
//                       alignItems: 'center',
//                       justifyContent: 'space-between',
//                       width: '100%',
//                     }}
//                   >
//                     {STAGES.map((stage, index) => {
//                       const isDone = index <= currentStep;

//                       return (
//                         <React.Fragment key={stage}>
//                           <Chip
//                             label={`${index + 1}. ${stage}`}
//                             color={isDone ? 'success' : 'default'}
//                             variant={isDone ? 'filled' : 'outlined'}
//                             sx={{
//                               minWidth: 120,
//                               fontWeight: isDone ? 600 : 400,
//                             }}
//                           />

//                           {/* Arithmetic (- 1) & Comparison (<) மூலம் சம அளவு இணைப்புக் கோடு */}
//                           {index < STAGES.length - 1 && (
//                             <Box
//                               sx={{
//                                 flex: 1,
//                                 height: '2px',
//                                 mx: 1,
//                                 backgroundColor: index < currentStep ? '#2e7d32' : '#e0e0e0',
//                               }}
//                             />
//                           )}
//                         </React.Fragment>
//                       );
//                     })}
//                   </Box>
//                 </CardContent>
//               </Card>
//             );
//           }
//         )}
//       </Stack>
//     </Container>
//   );
// }

// export default Tracker;

// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import {Box,Paper,Typography,TextField,Chip,Stack,Divider,InputAdornment} from '@mui/material';
// import SearchIcon from '@mui/icons-material/Search';
// import CheckCircleIcon from '@mui/icons-material/CheckCircle';
// import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
// import LocalShippingIcon from '@mui/icons-material/LocalShipping';
// import LocationOnIcon from '@mui/icons-material/LocationOn';
// import PersonIcon from '@mui/icons-material/Person';
// import PhoneIcon from '@mui/icons-material/Phone';
// import PaymentIcon from '@mui/icons-material/Payment';
// const STAGES = ['Confirmed', 'In Transit', 'Out Of Delivery', 'Delivered'];
// function Tracker() {
//   const [orders, setOrders] = useState([]);
//   const [search, setSearch] = useState('');
//   useEffect(() => {
//     axios
//       .get('http://localhost:5000/data')
//       .then((res) => setOrders(res.data))
//       .catch((err) => console.error('Error fetching orders:', err));
//   }, []);
//   const filteredOrders = orders.filter((item) => {
//     const query = search.toLowerCase().trim();
//     return (
//       item.orderID.toString().includes(query) ||
//       item.OrderStatus.toLowerCase().includes(query) ||
//       item.OrderName.toLowerCase().includes(query)
//     );
//   });
//   return (
//     <Box
//       sx={{minHeight: '100vh',background: 'linear-gradient(135deg, #f0f4f8 0%, #d9e2ec 100%)', py: 5,px: 2,}}
//     >
//       <Box sx={{ maxWidth: 800, mx: 'auto' }}>
//         <Box sx={{ textAlign: 'center', mb: 4 }}>
//           <Stack direction="row" justifyContent="center" alignItems="center" spacing={1}>
//             <LocalShippingIcon sx={{ fontSize: 36, color: '#1976d2' }} />
//             <Typography variant="h4" fontWeight="bold" color="#102a43">
//               Order Tracker
//             </Typography>
//           </Stack>
//           {/* <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
//             Track your shipment status by Order ID, Customer Name, or Status
//           </Typography> */}
//           <TextField
//             variant="outlined"
//             placeholder="Search Order ID (e.g., 3507), Name, or Status..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             sx={{mt: 3,width: { xs: '100%', sm: 450 },backgroundColor: 'white',borderRadius: 2,boxShadow: '0 4px 12px rgba(0,0,0,0.05)',}}
//             InputProps={{
//               startAdornment: (
//                 <InputAdornment position="start">
//                   <SearchIcon color="primary" />
//                 </InputAdornment>
//               ),
//             }}
//           />
//         </Box>
//         <Stack spacing={3}>
//           {filteredOrders.map(
//             ({orderID,OrderLocation,OrderStatus,OrderPayment,
//               OrderName,
//               OrderPrice,
//               OrderContact,
//             }) => {
//               const currentStepIndex = STAGES.findIndex(
//                 (s) => s.toLowerCase() === OrderStatus.toLowerCase().trim()
//               );
//               return (
//                 <Paper
//                   key={orderID}
//                   elevation={3}
//                   sx={{
//                     p: 3,
//                     borderRadius: 3,
//                     backgroundColor: '#ffffff',
//                     transition: 'transform 0.2s',
//                     '&:hover': { transform: 'translateY(-3px)' },
//                   }}
//                 >
//                   <Stack
//                     direction="row"
//                     justifyContent="space-between"
//                     alignItems="center"
//                     sx={{ mb: 1.5 }}
//                   >
//                     <Typography variant="h6" fontWeight="bold" color="primary">
//                       Order {orderID}
//                     </Typography>
//                     <Chip
//                       label={`₹${OrderPrice} • ${OrderPayment}`}
//                       color="secondary"
//                       variant="outlined"
//                       icon={<PaymentIcon />}
//                       sx={{ fontWeight: 'bold' }}
//                     />
//                   </Stack>
//                   <Stack
//                     direction={{ xs: 'column', sm: 'row' }}
//                     spacing={2}
//                     sx={{ mb: 2, color: 'text.secondary' }}
//                   >
//                     <Stack direction="row" alignItems="center" spacing={0.5}>
//                       <PersonIcon fontSize="small" color="action" />
//                       <Typography variant="body2">
//                         <b>{OrderName}</b>
//                       </Typography>
//                     </Stack>

//                     <Stack direction="row" alignItems="center" spacing={0.5}>
//                       <LocationOnIcon fontSize="small" color="error" />
//                       <Typography variant="body2">{OrderLocation}</Typography>
//                     </Stack>

//                     <Stack direction="row" alignItems="center" spacing={0.5}>
//                       <PhoneIcon fontSize="small" color="success" />
//                       <Typography variant="body2">{OrderContact}</Typography>
//                     </Stack>
//                   </Stack>

//                   <Divider sx={{ my: 2 }} />
//                   <Box
//                     sx={{
//                       display: 'flex',
//                       alignItems: 'center',
//                       justifyContent: 'space-between',
//                       flexWrap: 'wrap',
//                       gap: 1,
//                       mt: 2,
//                     }}
//                   >
//                     {STAGES.map((stage, index) => {
//                       const isDone = index <= currentStepIndex;

//                       return (
//                         <React.Fragment key={stage}>
//                           <Chip
//                             label={`${index + 1}. ${stage}`}
//                             icon={
//                               isDone ? (
//                                 <CheckCircleIcon style={{ color: 'white' }} />
//                               ) : (
//                                 <RadioButtonUncheckedIcon />
//                               )
//                             }
//                             sx={{
//                               px: 1,
//                               py: 2.2,
//                               fontWeight: 'bold',
//                               fontSize: '0.85rem',
//                               backgroundColor: isDone ? '#2e7d32' : '#f1f5f9',
//                               color: isDone ? '#ffffff' : '#64748b',
//                               boxShadow: isDone
//                                 ? '0 3px 8px rgba(46, 125, 50, 0.3)'
//                                 : 'none',
//                             }}
//                           />

//                           {index < STAGES.length - 1 && (
//                             <Box
//                               sx={{
//                                 flexGrow: 1,
//                                 height: '4px',
//                                 borderRadius: 2,
//                                 minWidth: '20px',
//                                 display: { xs: 'none', md: 'block' },
//                                 backgroundColor:
//                                   index < currentStepIndex ? '#2e7d32' : '#e2e8f0',
//                               }}
//                             />
//                           )}
//                         </React.Fragment>
//                       );
//                     })}
//                   </Box>
//                 </Paper>
//               );
//             }
//           )}

//           {filteredOrders.length === 0 && (
//             <Paper sx={{ p: 4, textAlign: 'center', borderRadius: 3 }}>
//               <Typography variant="h6" color="text.secondary">
//                 No matching orders found!
//               </Typography>
//             </Paper>
//           )}
//         </Stack>
//       </Box>
//     </Box>
//   );
// }

// export default Tracker;
// import React, { useState,useEffect } from 'react';
// import Chip from '@mui/material/Chip';
// import axios from 'axios'
// function Tracker(){
//   const [value,setValue]=useState([])
//   const [search,setSearch]=useState("")
//  const handleChange = (e) => {
//     setSearch(e.target.value);
//   };
//  useEffect(()=>{
//   axios.get("http://localhost:5000/data")
//   .then((res)=>setValue(res.data))
// },[]
// )
//   console.log(value);
//   return(
//        <>
//          <h3>TRACKER</h3>
//  <input onChange={handleChange} />
// <br/>
//       {value
//          .filter((item)=>item.orderID.toString().includes(search))
//         .map((pos)=>
//         (
//           <>
//           <br/><br/>
//           Name: {pos.OrderName}<br/>
//           ID: {pos.orderID}<br/>
//           Location: {pos.OrderLocation}<br/>
//           Status: {pos.OrderStatus}<br/>
//           Payment: {pos.OrderPayment}<br/>
//           Contact: {pos.OrderContact}<br/>
//           <Chip 
//           label="Confirmed"
//           onClick={handleChange}
//           style={pos.OrderStatus==="confirmed"||pos.OrderStatus==="in transit"|| pos.OrderStatus==="out of delivery"||pos.OrderStatus==="delivered" ? {width:"100px",backgroundColor:"Green",height:"20px"}:{width:"100px",backgroundColor:"Red",height:"20px"}}/>
//           <Chip 
//           label="In Transit"
//           onClick={handleChange}
//           style={pos.OrderStatus==="in transit"|| pos.OrderStatus==="out of delivery"||pos.OrderStatus==="delivered" ? {width:"100px",backgroundColor:"Green",height:"20px"}:{width:"100px",backgroundColor:"Red",height:"20px"}}/>
//           <Chip 
//           label="Out Of Delivery"
//           onClick={handleChange}
//           style={pos.OrderStatus==="out of delivery"||pos.OrderStatus==="delivered" ? {width:"100px",backgroundColor:"Green",height:"20px"}:{width:"100px",backgroundColor:"Red",height:"20px"}}/>
//           <Chip
//           label="Delivered"
//           onClick={handleChange}
//           style={pos.OrderStatus==="delivered" ? {width:"100px",backgroundColor:"Green",height:"20px"}:{width:"100px",backgroundColor:"Red",height:"20px"}}/>

//           </>
          
//         )
        
//         )}
           

// </>
// )
// }
// export default Tracker;









// import React, { useState } from 'react';
// import Chip from '@mui/material/Chip';
// import Stack from '@mui/material/Stack';
// import Button from '@mui/material/Button';
// export default function ColorChips() {
//   const [step, setStep] = useState(0);
//   const stages = ['Step 1','Step 2','Step 3','Step 4'];
//   const nextStep = () => {
//     if (step<stages.length- 1) {
//       setStep(step + 1);
//     }
//   };
//   const prevStep = () => {
//     if (step > 0) {
//       setStep(step - 1); 
//     }
//   };
//   return (
//     <Stack spacing={3} sx={{ alignItems: 'center', mt: 5 }}>
//       <Stack direction="row" spacing={1}>
//         {stages.map((stage, index) => (
//           <Chip
//             key={stage}
//             label={`${index + 1}. ${stage}`}
//             color={index < step ? 'success' : index === step ? 'primary' : 'default'}
//             variant={index <= step ? 'filled' : 'outlined'}
//           />
//         ))}
//       </Stack>
//       <Stack direction="row" spacing={2}>
//         <Button
//           variant="outlined"
//           onClick={prevStep}
//           disabled={step === 0}
//         >
//           Back
//         </Button>
//         <Button
//           variant="contained"
//           onClick={nextStep}
//           disabled={step >= stages.length - 1}
//         >
//           Next
//         </Button>
//       </Stack> 
//     </Stack>
//   );
// }




// {/* // import Test from './Phase 3/Test'
// // const Child = ()=>{ */}
// {/* //  return (
// //   <div>
// //          <Test name="Quantity"/>

// //          </div>
// // )
// //    }
// // export default Child */}















// .
//   const [Name, setName] = useState('');
//   const [username, setUsername] = useState('');
//   const [apiUsers, setApiUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//     const [email, setEmail] = useState('');
//   const [address, setAddress] = useState('');

//   useEffect(() => {
//     axios.get('https://jsonplaceholder.typicode.com/users')
//       .then(response => {
//         setApiUsers(response.data);
//         setLoading(false);
//       })
//       .catch(err => {
//         console.error("Error fetching data:", err);
//         setLoading(false);
//       });
//   }, []);

//   return (
//     <center><PersonIcon/>
//         <Typography variant="h4" gutterBottom style={{color:'red',fontFamily:'cursive'}}>
//        STUDENT DATA
//       </Typography>

// <div style={{ height: '60vh', overflowY: 'auto', textAlign: 'left', padding: '10px' }}>
//   <center>
//   {apiUsers.map((user) => (
//     <div key={user.id} style={{ borderBottom: '1px solid white', padding: '10px 0' }}>
//       <p style={{ margin: '5px 0' }}><strong>ID:</strong> {user.id}</p>
//       <p style={{ margin: '5px 0' }}><strong>Name:</strong> {user.name}</p>
//       <p style={{ margin: '5px 0' }}><strong>User:</strong> {user.username}</p>
//       <p style={{ margin: '5px 0' }}><strong>Email:</strong> {user.email}</p>
//       <p style={{ margin: '5px 0' }}><strong>City:</strong> {user.address.city}</p>
//     </div>
//   ))}
//   </center>
// </div><br/>
           
//     <div style={{backgroundColor:'orangered',fontFamily:'cursive',width:'30%',height:'80vh',color:'white',boxShadow:'7px 7px 7px 7px orange',padding:'10px'}}>
//       <h1>Student Dashboard</h1>
//       <form>
//         <div><h4>
//           <p style={{fontSize:'25px',fontFamily:'cursive'}}>Name:</p>
//           <input type="text" style={{width:'50%', padding:'10px'}} value={Name} onChange={(e) => setName(e.target.value)} placeholder="Enter Name"/>
//        </h4> </div>
//         <div ><h4>
//           <p style={{fontSize:'25px',fontFamily:'cursive'}}>Username:</p>
//           <input type="number" style={{width:'50%', padding:'10px'}} value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter Username" />
//        </h4> </div>
//          <div >
//           <p style={{fontSize:'25px',fontFamily:'cursive'}}>Email:</p><h4>
//           <input type="text" style={{width:'50%', padding:'10px'}} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter Email" />
//         </h4></div>
//          <div >
//           <p style={{fontSize:'25px',fontFamily:'cursive'}}>Address:</p><h4>
//           <input type="text" style={{width:'50%', padding:'10px'}} value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Enter Address" />
//         </h4></div><br/>
         
//         <button type="submit" style={{width:'20%', padding:'5px',}} >Submit</button>
//       </form>
//     </div>
//     </center>
//   );
// }

// export default App;


























// import { useEffect, useState } from "react";
// import axios from "axios";
// import Dashboard from "./Task5/Dashboard";

// function App() {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     axios
//       .get("https://fakestoreapi.com/products")
//       .then((response) => {
//         setProducts(response.data);
//       })
//       .catch((error) => {
//         console.log(error);
//       })
//       .finally(() => {
//         setLoading(false);
//       });
//   }, []);
//  console.log(products);
 
//   return (
//     <Dashboard products={products} />
//   );
// }

// export default App;



// import UserList from "./Task4/UserList";

// function App() {
//   return (
//     <center>
//     <div style={{backgroundColor:'purple',color:'white',width:'50%',height:'50vh'}}>
      
//       <h1>User Directory</h1>
//       <UserList />
//     </div>
//       </center>

//   );
// }

// export default App;









// import EmployeePage from "./Task3/EmployeePage";
// import Typography from '@mui/material/Typography';
// import IconButton from '@mui/material/IconButton';
// import Badge from '@mui/material/Badge';
// import MailIcon from '@mui/icons-material/Mail';

// function App() {
//   const employee = {
//     name: "Priya",
//     role: "Frontend Developer",
//     salary: 30000,
//     skills: ["React", "JavaScript", "CSS"]
//   };

//   return (

//   <center>
//    <IconButton aria-label="show 14 unread messages"style={{fontSize:'15%'}}>
//   <Badge badgeContent={14} color="primary">
//     <MailIcon />
//   </Badge>
// </IconButton>
//     <Typography variant="h5" gutterBottom style={{fontFamily:'Times New Roman',color:'green'}}>
//         EMPLOYEE 
//       </Typography>
//       <div style={{backgroundColor:'green',width:'30%',border:'2px solid lightgreen',height:'30vh',color:'white',boxShadow:"7px 7px 7px 7px lightgreen"}}>
//     <EmployeePage employee={employee} />
//   </div>
//   </center>
//   )
// }

// export default App;









// import React from 'react'
// import Parent from "./Task2/Parent";
// import Typography from '@mui/material/Typography';

// function App() {
//   const student = {
//     name: "Arun",
//     department: "MERN Stack"
//   };

//   return (
//   <div style={{backgroundColor:'purple',Width:'10%',border:'2px solid red'}}>
 
//  <center> <Typography variant="h4" gutterBottom>
// STUDENT DETAILS      </Typography></center>
//   <Parent student={student} />;
//   </div>
//   )
// }

// export default App;













// import React from 'react'
// import Button from '@mui/material/Button';
// import InputBox from './MERN Test/InputBox.js';
// import TextField from '@mui/material/TextField';
// import Switch from '@mui/material/Switch';
// import LockIcon from '@mui/icons-material/Lock';
// import Paper from '@mui/material/Paper';
// import Box from '@mui/material/Box';
// import Typography from '@mui/material/Typography';
// const App=()=>{ 
// return(
//   <div style={{marginLeft:'70px'}}>
//   <center>
//    <Paper  style={{border:'1px solid black',width:'300px',height:'450px',padding:'20px'}}>

    
  
   
//     <LockIcon sx={{color:'black',fontSize:45}}/><br /><br />
//      <Typography variant="h5" gutterBottom>
// Welcome Back!      </Typography>
// <span>Username</span><center/><br />
// <TextField label="Outlined secondary" color="secondary" focused /><br /><br />
// <span>Password</span><center/><br />
// <TextField
//           id="standard-password-input"
//           label="Password"
//           type="password"
//           autoComplete="current-password"
//           variant="standard"
//         /><br /><br />
//         <Button variant="contained">Login</Button>
// </Paper>
// </center>
  
//   </div>
// )
// }
// export default App;


// // import Counter from './Counter.js'
// // import GetData from './GetData.js';
// // import Crypto from './MERN Test/Crypto.js';
// import InputBox from './MERN Test/InputBox.js';
// const App=()=>{
//   return (
//     <div>
//       <InputBox />
//     </div>
//   )
// };

// export default App;














// // import React from "react";
// // import { BrowserRouter } from "react-router-dom";
// // import Home from "./Home.js";
// // import "./App.css";

// // function App() {
// // const products = [
// // {
// // id: 1,
// // name: "Pink Running Shoes",
// // price: 500,
// // oldPrice: 899,
// // image:
// // "https://png.pngtree.com/thumb_back/fh260/background/20240622/pngtree-running-and-sports-shoes-image_15805712.jpg",
// // },

// // {
// // id: 2,
// // name: "Turquoise Shoes",
// // price: 1000,
// // oldPrice: 2500,
// // image:
// // "https://i.etsystatic.com/8379098/r/il/624be7/8112320874/il_fullxfull.8112320874_tlqa.jpg"
// // },

// // {
// // id: 3,
// // name: "Green Socks and Shoes",
// // price: 2500,
// // oldPrice: 2999,
// // image:
// // "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPW72LIBo5sUCsegaF_9AkjPHc1OXX_FibeHALqqDvDUvlVWSKbc3Cz6Q&s=10",
// // },
// // ];

// // return ( <BrowserRouter> <Home products={products} /> </BrowserRouter>
// // );
// // }

// // export default App;


// // // // import logo from './logo.svg';
// // // // import './App.css';
// // // // import Header from './Header.js'
// // // // function App() {
// // // //   return (
// // // //     <div className="App">
      
// // // //       <Header/>
      
      
// // // //     </div>
// // // //   );
// // // // }

// // // // export default App;
 
// // // // import logo from './logo.svg';
// // // // import './App.css';
// // // // import ArrowFunction from './ArrowFunction.js'
// // // // function App() {
// // // //   return (
// // // //     <div className="App">
      
// // // //       <ArrowFunction/>
      
      
// // // //     </div>
// // // //   );
// // // // }

// // // // export default App;
// // // //  import logo from './logo.svg';
// // // // import ArrowFunction from './ArrowFunction.js'
// // // // import './App.css';
// // // // import ObjectExample from './ObjectExample.js';
// // // // function App() {
// // // //   return (
// // // //     <div className="App">
      
// // // //       <ObjectExample/>
      
      
// // // //     </div>
// // // //   );
// // // // }

// // // // export default App;

// import './App.css';
// // import Task1 from './Task1.js';
// // import '/.Task1.css'
// // import Project1 from './Project1.js';
// // import Accordion from './Accordion.js'
// // import ModelBox from './ModelBox.js'
// // import Object from './Object.js'
// // import Home from './Home.js';
// // import Product from './Product';
// // import {Routes,Route,Link} from 'react-router'
// import Counter from './Counter.js';
// function App() {
//   return (
//     <div className="App">
      
//  <Counter/>
      
      
//     </div>
//   );
// }
// export default App;







// // // function App() {
// // //   const productObj = [{
// // //     name: "Adidas",
// // //     price: "3000",
// // //     strikePrice: "5000",

// // //   },
// // //   {
// // //     name: "Puma",
// // //     price: "2500",
// // //     strikePrice: "3500",

// // //   },
// // //   {
// // //     name: "Nike",
// // //     price: "4000",
// // //     strikePrice: "6000",

// // //   }]
// // //   const productSOCK = [{
// // //     name: "Cotton SOCKS",
// // //     price: "3000",
// // //     strikePrice: "5000",

// // //   },
// // //   {
// // //     name: "LINEN",
// // //     price: "2500",
// // //     strikePrice: "3500",

// // //   },
// // //   {
// // //     name: "VELVET",
// // //     price: "4000",
// // //     strikePrice: "6000",

// // //   }]
// // //   return (
// // //     <div className="App">

// // //       {/* <Header />x */}
// // //       {/* <ArrowFunction /> */}
// // //       {/* <ObjectExample /> */}
// // //       {/* <Project />  */}
// // //       {/* <Accordion /> */}
// // //       {/* <ModalBox/> */}
// // //       {/* <ObjectDemo /> */}
// // //       {/* <ErrorHandling data={obj} /> */}
// // //       {/* <Product productObj={productObj} />
// // //       <Product productObj={productSOCK} /> */}
// // // <Routes>
// // //   <Route path="/" element={<Home />}/>
// // //   <Route path='/product' element={<Product productObj={productObj}/>}/>

// // // </Routes>
// // // <Link to='/'>Home</Link>
// // // <Link to='/product'>Product</Link>


// // // <Home/>


// // //     </div>
// // //   );
// // // }



// // // export default App; */}
