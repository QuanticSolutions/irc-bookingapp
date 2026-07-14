import { useState, useEffect } from 'react';
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Table from "@mui/material/Table";
import TableRow from "@mui/material/TableRow";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import { Edit, Delete } from "@mui/icons-material";
import { styled } from "@mui/material/styles";
import ConfirmationDialog from "../../../components/ConfirmationDialog";
import { getUsers, deleteUser } from "../../../../api/Consumer";

const CardHeader = styled(Box)(() => ({
  display: "flex",
  paddingLeft: "24px",
  paddingRight: "24px",
  marginBottom: "12px",
  alignItems: "center",
  justifyContent: "space-between"
}));

const Title = styled("span")(() => ({
  fontSize: "1rem",
  fontWeight: "500",
  textTransform: "capitalize"
}));

const StyledTable = styled(Table)(() => ({
  minWidth: 650,
  "& th": {
    fontWeight: "bold",
  },
  "& td, & th": {
    padding: "12px",
    textAlign: "center",
  },
}));

const UserTable = styled(Table)(() => ({
  minWidth: 400,
  whiteSpace: "pre",
  "& small": {
    width: 50,
    height: 15,
    borderRadius: 500,
    boxShadow: "0 0 2px 0 rgba(0, 0, 0, 0.12), 0 2px 2px 0 rgba(0, 0, 0, 0.24)"
  },
  "& td": { borderBottom: "none" },
  "& td:first-of-type": { paddingLeft: "16px !important" }
}));


export default function UsersTable({ title }) {

  const [open, setOpen] = useState(false);
  const [users, setUsers] = useState([]);

  useEffect(
    () => {
      getUsers().then(setUsers);
    }
  )

  return (
    <Card elevation={3} sx={{ pt: "20px", mb: 3 }}>
      <CardHeader>
        <Title>{title}</Title>
      </CardHeader>

      <Box overflow="auto">
        <UserTable>
          <StyledTable>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#222A45" }}>
                <TableCell colSpan={2} align="center" sx={{ px: 3, color: "#fff", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }}>
                  ID
                </TableCell>

                <TableCell colSpan={3} align="center" sx={{ px: 3, color: "#fff", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }}>
                  User Name
                </TableCell>

                <TableCell colSpan={3} align="center" sx={{ px: 3, color: "#fff", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }}>
                  Role
                </TableCell>

                <TableCell colSpan={2} align="center" sx={{ px: 3, color: "#fff", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }}>
                  Edit
                </TableCell>

                <TableCell colSpan={2} align="center" sx={{ px: 3, color: "#fff", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }}>
                  Delete
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {users.map((user, index) => (
                <TableRow key={index} sx={{ "&:hover td": { backgroundColor: "#9AA1CC" } }} hover>
                  <TableCell colSpan={2} align="center" sx={{ px: 3, textTransform: "capitalize", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }}>
                    {user.id}
                  </TableCell>

                  <TableCell align="center" colSpan={3} sx={{ px: 3, textTransform: "capitalize", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }}>
                    {user.userName}
                  </TableCell>

                  <TableCell sx={{ px: 3, textTransform: "capitalize", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }} align="center" colSpan={3}>
                    {user.role}
                  </TableCell>

                  <TableCell sx={{ px: 3, textTransform: "capitalize", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }} align="center" colSpan={2}>
                    <a href="/user/edit" onClick={() => localStorage.setItem("User Id", user.id)}>
                      <Edit />
                    </a>
                  </TableCell>

                  <TableCell sx={{ px: 3, textTransform: "capitalize", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }} align="center" colSpan={2}>
                    <a href="#" onClick={() => { setOpen(true); localStorage.setItem("User Id", user.id) }}>
                      <Delete />
                    </a>
                  </TableCell>

                </TableRow>
              ))}
            </TableBody>
          </StyledTable>
          <ConfirmationDialog open={open} text="Delete User" title="Confirmation" btnTitle="Yes" onCloseClick={() => setOpen(false)} onYesClick={() => { setOpen(false); deleteUser(localStorage.getItem("User Id")) }} />
        </UserTable>
      </Box>
    </Card>
  );
}

