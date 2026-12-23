import { useState, useEffect } from "react";
import Button from "@mui/material/Button";
import { getRole, isAuthenticated } from "../../../../api/Consumer";
import { Navigate } from "react-router-dom";
import {
  MenuItem,
  Select,
  InputLabel,
  FormControl
} from "@mui/material";
import TextField from "@mui/material/TextField";
import Grid from "@mui/material/Grid2";
import Stack from "@mui/material/Stack";
import { Box, styled } from "@mui/material";
import { Breadcrumb, SimpleCard } from "app/components";
import { Span } from "app/components/Typography";
import { updateUser, getUser } from "../../../../api/Consumer";

const Container = styled("div")(({ theme }) => ({
  margin: "30px",
  [theme.breakpoints.down("sm")]: { margin: "16px" },
  "& .breadcrumb": {
    marginBottom: "30px",
    [theme.breakpoints.down("sm")]: { marginBottom: "16px" }
  }
}));

const UserEditForm = () => {

  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const id = localStorage.getItem('User Id');
    updateUser(id, { userName, password, role }).then(() => window.location.href = "/users");
  };

  useEffect(
    () => {
      if (getRole() != "Admin") {
        window.location.href = "/*";
      }
      if (!isAuthenticated()) {
        window.location.href = "/session/signin";
      }
      getUser(localStorage.getItem("User Id"))
        .then(
          user => {
            setUserName(user.userName)
            setRole(user.role)
            setPassword(user.password)
          }
        )
    },
    []
  )

  return (
    <Container>
      <Box className="breadcrumb">
        <Breadcrumb routeSegments={[{ name: "Edit User" }]} />
      </Box>
      <Stack spacing={3}>
        <SimpleCard title="User Form">
          <div>
            <form onSubmit={handleSubmit}>
              <Grid container spacing={6}>
                <Grid size={{ md: 6, xs: 12 }} sx={{ my: 2 }}>
                  <Stack spacing={3}>
                    <TextField
                      label="User Name"
                      variant="outlined"
                      fullWidth
                      name="discountName"
                      placeholder="Enter User Name"
                      margin="normal"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      required
                    />
                    <FormControl fullWidth>
                      <InputLabel sx={{ backgroundColor: "#fff", padding: "0.1rem" }}>Roles</InputLabel>
                      <Select name="roles" value={role} onChange={(e) => setRole(e.target.value)} required>
                        <MenuItem value="admin">Admin</MenuItem>
                        <MenuItem value="standard">Standard</MenuItem>
                      </Select>
                    </FormControl>
                    <TextField
                      label="Password"
                      variant="outlined"
                      fullWidth
                      name="password"
                      placeholder="Enter Password"
                      margin="normal"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </Stack>
                </Grid>
              </Grid>
              <Button color="primary" variant="contained" type="submit" sx={{ backgroundColor: "#222A45", marginTop: "1.5rem" }}>
                <Span sx={{ textTransform: "capitalize" }}>Submit</Span>
              </Button>
            </form>
          </div>
        </SimpleCard>
      </Stack>
    </Container >
  );
};

export default UserEditForm;
