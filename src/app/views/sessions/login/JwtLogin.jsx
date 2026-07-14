import { useState } from "react";
import { Formik } from "formik";
import Card from "@mui/material/Card";
import TextField from "@mui/material/TextField";
import { Typography, Button, IconButton, InputAdornment } from "@mui/material";
import Grid from "@mui/material/Grid2";
import styled from "@mui/material/styles/styled";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { login } from "../../../../api/Consumer"

const ContentBox = styled("div")(() => ({
  height: "100%",
  padding: "32px",
  position: "relative",
  background: "rgba(0, 0, 0, 0.01)"
}));

const StyledRoot = styled("div")(() => ({
  display: "flex",
  alignItems: "center",
  flexDirection: "column",
  backgroundImage: 'url(/assets/images/loginbg.png)',
  minHeight: "100% !important",
  "& .card": {
    maxWidth: 500,
    minHeight: 400,
    margin: "1rem",
    display: "flex",
    borderRadius: 12,
    alignItems: "center"
  },

  ".img-wrapper": {
    height: "20%",
    maxWidth: 200,
    marginTop: "2.5rem"
  }
}));

const initialValues = {
  email: "",
  password: "",
};



export default function JwtLogin() {

  const [error, setError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleFormSubmit = (values) => {
    login(values)
      .then(
        response => {
          console.log(response);
          if (response.status != 200) {
            setError(true);
          }
          else {
            setError(false);
            window.location.href = "/dashboard";
          }
        }
      )
  };

  return (
    <StyledRoot>
      <Grid size={{ sm: 6, xs: 12 }}>
        <div className="img-wrapper">
          <img src="/assets/images/Logo.png" width="100%" alt="" />
        </div>
      </Grid>
      <Card className="card">
        <Grid>

          <Grid size={{ sm: 6, xs: 12 }}>
            <ContentBox>
              <Typography variant="h6" textAlign={"center"} padding={"3px"} color={"#222A45"}>Login Form</Typography>
              <Formik
                onSubmit={handleFormSubmit}
                initialValues={initialValues}
              >
                {({
                  values,
                  handleChange,
                  handleSubmit
                }) => (
                  <form onSubmit={handleSubmit}>
                    <TextField
                      fullWidth
                      size="small"
                      type="text"
                      name="userName"
                      label="Username"
                      variant="outlined"
                      value={values.username}
                      onChange={handleChange}
                      onClick={() => setError(false)}
                      sx={{ mb: 3 }}
                    />

                    <TextField
                      fullWidth
                      size="small"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      label="Password"
                      variant="outlined"
                      value={values.password}
                      onChange={handleChange}
                      onClick={() => setError(false)}
                      sx={{ mb: 1.5 }}
                      slotProps={
                        {
                          input: { endAdornment: (
                            <InputAdornment position="end">
                              <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                                {showPassword ? <VisibilityOff /> : <Visibility />}
                              </IconButton>
                            </InputAdornment>
                          )}
                        }
                      }
                    />
                    <Button
                      type="submit"
                      color="primary"
                      variant="contained"
                      fullWidth
                      sx={{ my: 2, backgroundColor: "#222A45" }}>
                      Login
                    </Button>
                    {
                      error &&
                      <Typography sx={{ color: "red" }}>Incorrect Username or Password</Typography>
                    }
                  </form>
                )}
              </Formik>
            </ContentBox>
          </Grid>
        </Grid>
      </Card>
    </StyledRoot>
  );
}
