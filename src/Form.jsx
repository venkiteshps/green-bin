import React from 'react'
import form from './assets/form.jpg'
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Checkbox, FormControlLabel, Stack, TextField } from '@mui/material';
import { addUserApi } from './Services/allApi';
import Header from './Components/Header';
import { useNavigate } from "react-router-dom";


function Form({ userDetails, setUserDetails }) {

    const navigate = useNavigate();
    const [checkedWaste, setCheckedWaste] = React.useState({
        eWaste: false,
        plastic: false,
        paper: false
    })

    const handleAddDetails = () => {

        if (!userDetails.fullname || !userDetails.number || !userDetails.address) {
            alert("Please fill all contact details")
            return
        }

        navigate('/preview')
    }

    const steps = ['Contact Details', 'Waste Details'];

    const [activeStep, setActiveStep] = React.useState(0);
    const [skipped, setSkipped] = React.useState(new Set());


    const isStepOptional = (step) => {
        return step === 1;
    };

    const isStepSkipped = (step) => {
        return skipped.has(step);
    };


    const handleNext = () => {
        let newSkipped = skipped;
        if (isStepSkipped(activeStep)) {
            newSkipped = new Set(newSkipped.values());
            newSkipped.delete(activeStep);
        }

        setActiveStep((prevActiveStep) => prevActiveStep + 1);
        setSkipped(newSkipped);
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };

    const handleSkip = () => {
        if (!isStepOptional(activeStep)) {
            // You probably want to guard against something like this,
            // it should never occur unless someone's actively trying to break something.
            throw new Error("You can't skip a step that isn't optional.");
        }

        setActiveStep((prevActiveStep) => prevActiveStep + 1);
        setSkipped((prevSkipped) => {
            const newSkipped = new Set(prevSkipped.values());
            newSkipped.add(activeStep);
            return newSkipped;
        });
    };

    const handleReset = () => {
        setActiveStep(0);
    };


    const renderStepContent = (step) => {
        switch (step) {
            case 0: return (
                <div>
                    <h3>Contact Details</h3>
                    <div className='d-flex row p-3'>
                        <TextField
                            onChange={e => setUserDetails({ ...userDetails, fullname: e.target.value })}
                            value={userDetails.fullname}
                            label="Full Name"
                            variant="standard"
                            sx={{
                                input: { color: "white" },
                                label: { color: "rgba(255,255,255,0.7)" },
                                "& .MuiInput-underline:before": { borderBottomColor: "rgba(255,255,255,0.5)" },
                                "& .MuiInput-underline:after": { borderBottomColor: "#ffffff" }
                            }}
                        />

                        <TextField
                            onChange={e => {
                                if (e.target.value.length <= 10) {
                                    setUserDetails({ ...userDetails, number: e.target.value })
                                }
                            }}
                            value={userDetails.number}
                            label="Phone Number"
                            variant="standard"
                            type="tel"
                            inputProps={{ maxLength: 10 }}

                            sx={{
                                input: { color: "white" },
                                label: { color: "rgba(255,255,255,0.7)" },
                                "& .MuiInput-underline:before": { borderBottomColor: "rgba(255,255,255,0.5)" },
                                "& .MuiInput-underline:after": { borderBottomColor: "#ffffff" }
                            }}
                        />
                        <TextField
                            onChange={e => setUserDetails({ ...userDetails, address: e.target.value })}
                            value={userDetails.address}

                            label="Address"
                            variant="standard"
                            sx={{
                                input: { color: "white" },
                                label: { color: "rgba(255,255,255,0.7)" },
                                "& .MuiInput-underline:before": { borderBottomColor: "rgba(255,255,255,0.5)" },
                                "& .MuiInput-underline:after": { borderBottomColor: "#ffffff" }
                            }}
                        />
                    </div>
                </div>
            )
            case 1: return (
                <div>
                    <h3>Waste Details</h3>
                    <div className='d-flex flex-column gap-3 p-3'>

                        <Stack direction="row" spacing={2} alignItems="center">

                            <FormControlLabel
                                control={
                                    <Checkbox
                                        checked={checkedWaste.eWaste}
                                        onChange={(e) =>
                                            setCheckedWaste({ ...checkedWaste, eWaste: e.target.checked })
                                        }
                                        sx={{
                                            color: "white",
                                            "&.Mui-checked": { color: "white" }
                                        }}
                                    />
                                }
                                label=" E - Waste "
                                sx={{ color: "white" }}
                            />

                            <TextField className='ms-5'
                                disabled={!checkedWaste.eWaste}

                                onChange={e => setUserDetails({ ...userDetails, eWaste: e.target.value })}
                                value={userDetails.eWaste}

                                label="Kg"
                                variant="standard"
                                type="number"
                                inputProps={{ min: 0, max: 50 }}
                                sx={{
                                    input: { color: "white" },
                                    label: { color: "rgba(255,255,255,0.7)" },
                                    "& .MuiInput-underline:before": {
                                        borderBottomColor: "rgba(255,255,255,0.5)"
                                    },
                                    "& .MuiInput-underline:after": {
                                        borderBottomColor: "white"
                                    }
                                }}
                            />


                        </Stack>

                        <Stack direction="row" spacing={2} alignItems="center">

                            <FormControlLabel
                                control={
                                    <Checkbox
                                        checked={checkedWaste.plastic}
                                        onChange={(e) =>
                                            setCheckedWaste({ ...checkedWaste, plastic: e.target.checked })
                                        }
                                        sx={{
                                            color: "white",
                                            "&.Mui-checked": { color: "white" }
                                        }}
                                    />
                                }
                                label="Plastic Waste"
                                sx={{ color: "white" }}
                            />

                            <TextField
                                disabled={!checkedWaste.plastic}

                                onChange={e => setUserDetails({ ...userDetails, plastic: e.target.value })}
                                value={userDetails.plastic}

                                label="Kg"
                                variant="standard"
                                type="number"
                                sx={{
                                    input: { color: "white" },
                                    label: { color: "rgba(255,255,255,0.7)" },
                                    "& .MuiInput-underline:before": {
                                        borderBottomColor: "rgba(255,255,255,0.5)"
                                    },
                                    "& .MuiInput-underline:after": {
                                        borderBottomColor: "white"
                                    }
                                }}
                            />


                        </Stack>



                        <Stack direction="row" spacing={2} alignItems="center">

                            <FormControlLabel
                                control={
                                    <Checkbox
                                        checked={checkedWaste.paper}
                                        onChange={(e) =>
                                            setCheckedWaste({ ...checkedWaste, paper: e.target.checked })
                                        }
                                        sx={{
                                            color: "white",
                                            "&.Mui-checked": { color: "white" }
                                        }}
                                    />
                                }
                                label="Paper Waste"
                                sx={{ color: "white" }}
                            />

                            <TextField
                                disabled={!checkedWaste.paper}

                                onChange={e => setUserDetails({ ...userDetails, paper: e.target.value })}
                                value={userDetails.paper}

                                label="Kg"
                                variant="standard"
                                type="number"
                                sx={{
                                    input: { color: "white" },
                                    label: { color: "rgba(255,255,255,0.7)" },
                                    "& .MuiInput-underline:before": {
                                        borderBottomColor: "rgba(255,255,255,0.5)"
                                    },
                                    "& .MuiInput-underline:after": {
                                        borderBottomColor: "white"
                                    }
                                }}
                            />


                        </Stack>

                        <Stack direction="row" spacing={2} alignItems="center">

                            <TextField
                                className="ms-3"
                                onChange={e => setUserDetails({ ...userDetails, date: e.target.value })}
                                value={userDetails.date}
                                label="Pickup Date"
                                type="date"
                                variant="standard"
                                InputLabelProps={{ shrink: true }}
                                inputProps={{ min: new Date().toISOString().split("T")[0] }}
                                sx={{
                                    width: "200px",
                                    input: { color: "white" },
                                    label: { color: "rgba(255,255,255,0.7)" },
                                    "& .MuiInput-underline:before": {
                                        borderBottomColor: "rgba(255,255,255,0.5)"
                                    },
                                    "& .MuiInput-underline:after": {
                                        borderBottomColor: "white"
                                    }
                                }}
                            />

                        </Stack>
                    </div>
                </div>
            )

            default: return null
        }
    }


    return (

        <>
            <Header />

            <div style={{
                backgroundImage: `url(${form})`,
                height: "100vh",
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}>

                <div className='d-flex align-items-center mt-5  vh-100 ms-5'>
                    <div className="w-50 text-center text-light p-5  my-5"
                        style={{
                            height: "500px",
                            background: "rgba(251, 251, 251, 0.34)",
                            backdropFilter: "blur(12px)",
                            WebkitBackdropFilter: "blur(12px)",
                            borderRadius: "20px",
                            border: "1px solid rgba(255,255,255,0.3)",
                            boxShadow: "0 8px 32px rgba(0,0,0,0.25)"
                        }}>
                        <div>
                            <Box sx={{ width: '100%' }}>
                                <Stepper activeStep={activeStep}
                                    sx={{
                                        "& .MuiStepLabel-label": { color: "white" },
                                        "& .MuiStepLabel-label.Mui-active": { color: "white", fontWeight: "bold" },
                                        "& .MuiStepLabel-label.Mui-completed": { color: "white" },
                                        "& .MuiSvgIcon-root": { color: "#4c584c" },
                                        "& .Mui-active .MuiSvgIcon-root": { color: "#17eb17" },
                                        "& .Mui-completed .MuiSvgIcon-root": { color: "#17eb17" },
                                        "& .MuiStepConnector-line": { borderColor: "rgba(5, 5, 5, 0.97)" }
                                    }}>
                                    {steps.map((label, index) => {
                                        const stepProps = {};
                                        const labelProps = {};
                                        if (isStepOptional(index)) {
                                            labelProps.optional = (
                                                <Typography variant="caption"></Typography>
                                            );
                                        }
                                        if (isStepSkipped(index)) {
                                            stepProps.completed = false;
                                        }
                                        return (
                                            <Step key={label} {...stepProps}>
                                                <StepLabel {...labelProps}>{label}</StepLabel>
                                            </Step>
                                        );
                                    })}
                                </Stepper>
                                {activeStep === steps.length ? (
                                    <React.Fragment>
                                        <Typography sx={{ mt: 2, mb: 1 }}>
                                            All steps completed - you&apos;re finished
                                        </Typography>
                                        <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                                            <Box sx={{ flex: '1 1 auto' }} />
                                            <Button onClick={handleReset}>Reset</Button>
                                        </Box>
                                    </React.Fragment>
                                ) : (
                                    <React.Fragment>
                                        <Typography sx={{ mt: 2, mb: 1 }}></Typography>
                                        <Box>
                                            {renderStepContent(activeStep)}
                                        </Box>
                                        <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                                            <Button
                                                color="inherit"
                                                disabled={activeStep === 0}
                                                onClick={handleBack}
                                                sx={{ mr: 1 }}
                                            >
                                                Back
                                            </Button>
                                            <Box sx={{ flex: '1 1 auto' }} />
                                            {isStepOptional(activeStep) && (
                                                <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>

                                                </Button>
                                            )}

                                            {activeStep === steps.length - 1 ? <Button onClick={handleAddDetails}>Finish</Button> :
                                                <Button onClick={handleNext}>Next</Button>}

                                        </Box>
                                    </React.Fragment>
                                )}
                            </Box>



                        </div>



                    </div>

                </div>
            </div>
        </>
    )
}

export default Form
