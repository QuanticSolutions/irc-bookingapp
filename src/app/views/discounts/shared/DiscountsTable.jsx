import { useState, useEffect } from "react";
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
import { getDiscounts, deleteDiscount, getRole } from "../../../../api/Consumer";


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

const DiscountTable = styled(Table)(() => ({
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

export default function DiscountsTable({ title }) {

  const [open, setOpen] = useState(false);
  const [discounts, setDiscounts] = useState([]);

  useEffect(
    () => {
      getDiscounts().then(setDiscounts)
    }
  )

  return (
    <Card elevation={3} sx={{ pt: "20px", mb: 3 }}>
      <CardHeader>
        <Title>{title}</Title>
      </CardHeader>

      <Box overflow="auto">
        <DiscountTable>
          <StyledTable>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#222A45" }}>
                <TableCell colSpan={2} align="center" sx={{ px: 3, color: "#fff", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }}>
                  ID
                </TableCell>

                <TableCell colSpan={3} align="center" sx={{ px: 3, color: "#fff", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }}>
                  Discount Name
                </TableCell>

                <TableCell colSpan={3} align="center" sx={{ px: 3, color: "#fff", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }}>
                  Amount
                </TableCell>
                {
                  getRole() == "Admin" &&
                  <TableCell colSpan={2} align="center" sx={{ px: 3, color: "#fff", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }}>
                    Edit
                  </TableCell>
                }
                {
                  getRole() == "Admin" &&
                  <TableCell colSpan={2} align="center" sx={{ px: 3, color: "#fff", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }}>
                    Delete
                  </TableCell>
                }
              </TableRow>
            </TableHead>

            <TableBody>
              {discounts.map((discount, index) => (
                <TableRow key={index} sx={{ "&:hover td": { backgroundColor: "#9AA1CC" } }} hover>
                  <TableCell colSpan={2} align="center" sx={{ px: 3, textTransform: "capitalize", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }}>
                    {discount.id}
                  </TableCell>

                  <TableCell align="center" colSpan={3} sx={{ px: 3, textTransform: "capitalize", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }}>
                    {discount.discountName}
                  </TableCell>

                  <TableCell sx={{ px: 3, textTransform: "capitalize", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }} align="center" colSpan={3}>
                    {discount.discountPrice}
                  </TableCell>
                  {
                    getRole() == "Admin" &&
                    <TableCell sx={{ px: 3, textTransform: "capitalize", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }} align="center" colSpan={2}>
                      <a href="/discount/edit" onClick={() => localStorage.setItem("Discount Id", discount.id)}>
                        <Edit />
                      </a>
                    </TableCell>
                  }
                  {
                    getRole() == "Admin" &&
                    <TableCell sx={{ px: 3, textTransform: "capitalize", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }} align="center" colSpan={2}>
                      <a href="#" onClick={() => { setOpen(true); localStorage.setItem("Discount Id", discount.id) }}>
                        <Delete />
                      </a>
                    </TableCell>
                  }

                </TableRow>
              ))}
            </TableBody>
          </StyledTable>
          <ConfirmationDialog open={open} text="Delete Discount" title="Confirmation" btnTitle="OK" onYesClick={() => { setOpen(false); deleteDiscount(localStorage.getItem("Discount Id")) }} onCloseClick={() => setOpen(false)} />

        </DiscountTable>
      </Box>
    </Card>
  );
}

