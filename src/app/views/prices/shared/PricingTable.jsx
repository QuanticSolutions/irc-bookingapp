import { useState, useEffect } from 'react';
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Table from "@mui/material/Table";
import TableRow from "@mui/material/TableRow";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import { Edit, Delete } from "@mui/icons-material";
import { styled, useTheme } from "@mui/material/styles";
import ConfirmationDialog from "../../../components/ConfirmationDialog";
import { getPricingTiers, deletePricingTier, getRole } from "../../../../api/Consumer";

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

const PricingTable = styled(Table)(() => ({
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

const Small = styled("small")(({ bgcolor }) => ({
  width: 50,
  height: 15,
  color: "#fff",
  padding: "2px 8px",
  borderRadius: "4px",
  overflow: "hidden",
  background: bgcolor,
  boxShadow: "0 0 2px 0 rgba(0, 0, 0, 0.12), 0 2px 2px 0 rgba(0, 0, 0, 0.24)"
}));

export default function PricingsTable() {
  const { palette } = useTheme();
  const [open, setOpen] = useState(false);
  const [pricingTiers, setPricingTiers] = useState([]);

  useEffect(
    () => {
      getPricingTiers().then(setPricingTiers);
    }
  )

  return (
    <Card elevation={3} sx={{ pt: "20px", mb: 3 }}>
      <CardHeader>
        <Title>Pricings</Title>
      </CardHeader>

      <Box overflow="auto">
        <PricingTable>
          <StyledTable>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#222A45" }}>
                <TableCell colSpan={2} align="center" sx={{ px: 3, color: "#fff", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }}>
                  ID
                </TableCell>

                <TableCell colSpan={3} align="center" sx={{ px: 0, color: "#fff", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }}>
                  Event Type
                </TableCell>

                <TableCell colSpan={3} align="center" sx={{ px: 0, color: "#fff", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }}>
                  Event Price
                </TableCell>
                {getRole() == "Admin" &&
                  <TableCell colSpan={2} align="center" sx={{ px: 0, color: "#fff", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }}>
                    Edit
                  </TableCell>
                }
                {getRole() == "Admin" &&
                  <TableCell colSpan={2} align="center" sx={{ px: 0, color: "#fff", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }}>
                    Delete
                  </TableCell>
                }
              </TableRow>
            </TableHead>

            <TableBody>
              {pricingTiers.map((tier, index) => (
                <TableRow key={index} sx={{ "&:hover td": { backgroundColor: "#9AA1CC" } }}>
                  <TableCell colSpan={2} align="center" sx={{ px: 3, textTransform: "capitalize", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }}>
                    {tier.id}
                  </TableCell>

                  <TableCell align="center" colSpan={3} sx={{ px: 0, textTransform: "capitalize", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }}>
                    {tier.name}
                  </TableCell>

                  <TableCell sx={{ px: 0, fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }} align="center" colSpan={3}>
                    {tier.price}
                  </TableCell>
                  {getRole() == "Admin" &&
                  <TableCell sx={{ px: 0, fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }} align="center" colSpan={2}>
                    <a href="/price/edit" onClick={() => localStorage.setItem("Tier Id", tier.id)}>
                      <Edit />
                    </a>
                  </TableCell>
                 }
                {getRole() == "Admin" &&
                  <TableCell sx={{ px: 0, fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }} align="center" colSpan={2}>
                    <a href="#" onClick={() => { setOpen(true); localStorage.setItem("Tier Id", tier.id) }}>
                      <Delete />
                    </a>
                  </TableCell>
               }
                </TableRow>
              ))}
            </TableBody>
          </StyledTable>
          <ConfirmationDialog open={open} text="Delete Tier" title="Confirmation" btnTitle="Yes" onCloseClick={() => setOpen(false)} onYesClick={() => { setOpen(false); deletePricingTier(localStorage.getItem("Tier Id")) }} />
        </PricingTable>
      </Box>
    </Card>
  );
}
