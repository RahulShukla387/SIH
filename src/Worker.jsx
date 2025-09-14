
import React from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
  Stepper,
  Step,
  StepLabel,
  Avatar
} from "@mui/material";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import HealthAndSafetyIcon from "@mui/icons-material/HealthAndSafety";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import SchoolIcon from "@mui/icons-material/School";

const steps = [
  "Mandatory Training",
  "Receive Safety Kit",
  "Worker Registration & Verification",
  "Scan QR & Upload Photos",
];

const WorkSafelyPage = () => {
  return (
    <> 
    
    <Box sx={{ p: 4, backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
    {/* <Box
    > */}
        <Box
    sx={{
      display: 'flex',
      alignItems: 'center',
    //  flexDirection: "colum",
       gap: 1,
      p: 1,
      border: '1px solid #ccc',
      borderRadius: 5,
      width: '100%',
      mb: 5,
    }} >
      <Avatar
        alt="User Name"
        src="./photos\rahul photo.jpeg"
        sx={{ width: 64, height: 64 }}
      />
       <Box> 
        <Typography variant="h6" color="black">Rahul Shukla</Typography> 
        <Typography variant="body2" color="text.secondary">
          rahul@example.com
        </Typography>
         </Box>
        
      {/* Page Title */}
      <Typography
        variant="h4"
        fontWeight="bold"
        gutterBottom
        align="center"
        color="success"
        mx={15}
      >
        🦺 Work Safely – Worker Safety Workflow
      </Typography>
      </Box>
    {/* </Box> */}

      {/* Stepper for Workflow */}
      <Stepper  alternativeLabel activeStep={-1} sx={{ mb: 5 }}>
        {steps.map((label) => (
          <Step key={label}>
         <StepLabel   StepIconProps={{
          sx: { color: 'success.main' }, 
        }} >  {label}
            </StepLabel>
          </Step>
        ))}
      </Stepper>

      {/* Cards for each step */}
      <Grid container spacing={8}  mx={20}>
        {/* Step 1 */}
        <Grid item xs={12} md={6}>
          <Card
            sx={{
              borderRadius: 3,
              boxShadow: 3,
              // height: "100%", // ⬅ makes all equal height
               width: 400,             // Fixed width (e.g., 300px)
              height: 250,   
              display: "flex",
              flexDirection: "",
              justifyContent: "space-between",
            }}
          >
            <CardContent sx={{ textAlign: "center" }}>
              <VerifiedUserIcon color="primary" sx={{ fontSize: 50 }} />
              <Typography variant="h6" gutterBottom>
                Worker Registration
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Workers are registered and verified in the system before starting
                their job.
              </Typography>
              <Button variant="contained" sx={{ mt: 3 }}>
                Register Now
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Step 2 */}
        <Grid item xs={12} md={6}>
          <Card
            sx={{
              borderRadius: 3,
              boxShadow: 3,
              // height: "100%",
               width: 400,             // Fixed width (e.g., 300px)
              height: 250,  
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <CardContent sx={{ textAlign: "center" }}>
              <HealthAndSafetyIcon color="success" sx={{ fontSize: 50 }} />
              <Typography variant="h6" gutterBottom>
                Safety Kit Distribution
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Each worker receives a safety kit before starting work.
              </Typography>
              <Button variant="contained" color="success" sx={{ mt: 3 }}>
                Get Kit
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Step 3 */}
        <Grid item xs={12} md={6}>
          <Card
            sx={{
              borderRadius: 3,
              boxShadow: 3,
              // height: "100%",
               width: 400,             // Fixed width (e.g., 300px)
                height: 250,  
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <CardContent sx={{ textAlign: "center" }}>
              <CameraAltIcon color="warning" sx={{ fontSize: 50 }} />
              <Typography variant="h6" gutterBottom>
                QR Scan & Photo Upload
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Workers scan QR and upload 1–2 photos while receiving their kits.
              </Typography>
              <Button variant="contained" color="warning" sx={{ mt: 3 }}>
                Upload Photos
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Step 4 */}
        <Grid item xs={12} md={6}>
          <Card
           sx={{
    width: 400,             // Fixed width (e.g., 300px)
    height: 250,            // Fixed height (e.g., 400px)
    borderRadius: 3,
    boxShadow: 3,
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  }}
          >
            <CardContent sx={{ textAlign: "center" }}>
              <SchoolIcon color="secondary" sx={{ fontSize: 50 }} />
              <Typography variant="h6" gutterBottom>
                Worker Training
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Mandatory safety training is provided before job onboarding.
              </Typography>
              <Button variant="contained" color="secondary" sx={{ mt: 3 }}>
                Start Training
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
    </>
  );
};

export default WorkSafelyPage;
