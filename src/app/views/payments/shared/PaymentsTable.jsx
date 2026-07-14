import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import { DataGrid } from "@mui/x-data-grid";
import Table from "@mui/material/Table";
import { styled } from "@mui/material/styles";
import moment from "moment-hijri";
import { getPayments } from "../../../../api/Consumer";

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

const PaymentTable = styled(Table)(() => ({
  minWidth: 400,
  whiteSpace: "pre",
  "& small": {
    width: 50,
    height: 15,
    borderRadius: 500,
    boxShadow: "0 0 2px 0 rgba(0, 0, 0, 0.12), 0 2px 2px 0 rgba(0, 0, 0, 0.24)"
  },
  "& td": { borderBottom: "none" },
  "& td:first-of-type": { paddingLeft: "15px !important" }
}));




export default function PaymentsTable({ title }) {

  const [payments, setPayments] = useState([]);

  const columns = [
    { field: "id", headerName: "ID", flex: 1, headerAlign: "center" },
    { field: "type", headerName: "Payment Type", flex: 1, headerAlign: "center" },
    { field: "invoice", headerName: "Invoice", flex: 1, headerAlign: "center" },
    { field: "title", headerName: "Event Name", flex: 1, headerAlign: "center" },
    { field: "mode", headerName: "Mode", flex: 1, headerAlign: "center" },
    { field: "date", headerName: "Date", flex: 1, headerAlign: "center" },
    { field: "amount", headerName: "Amount", flex: 1, headerAlign: "center" },
    { field: "transaction_id", headerName: "Transaction ID", flex: 1, headerAlign: "center" }
  ];

  useEffect(() => {
    getPayments().then((data) => {
      const updatedPayments = data.map(payment => ({
        ...payment,
        date: moment(payment.date).format("DD-MM-YYYY")
      }));
      setPayments(updatedPayments);
    });
  }, []);

  return (
    <Card elevation={3} sx={{ pt: "20px", mb: 3 }}>
      <CardHeader>
        <Title>{title}</Title>
      </CardHeader>

      <Box overflow="auto">
        <PaymentTable>
          <DataGrid rows={payments} columns={columns}
            pageSize={5}
            sx={{
              width: "100%",
              "@media (max-width: 1440px)": {
                width: "150%",
                overflow: "scroll",
              },
              "@media (max-width: 768px)": {
                width: "185%",
                overflow: "scroll",
              },
              "@media (max-width: 425px)": {
                width: "290%",
                overflow: "scroll",
              },
              "@media (max-width: 375px)": {
                width: "320%",
                overflow: "scroll",
              },
              "@media (max-width: 320px)": {
                width: "340%",
                overflow: "scroll",
              },
              "& .MuiDataGrid-columnHeaders": {
                background: "#222A45 !important",
                textAlign: "center !important"
              },
              "& .MuiDataGrid-columnHeader": {
                background: "#222A45 !important",
                color: "#fff !important",
                textAlign: "center !important",
                borderWidth: "0 !important"
              },
              "& .MuiDataGrid-cell": {
                textAlign: "center !important"
              },
              "& .MuiDataGrid-menuIconButton": {
                color: "#fff !important"
              },
              "& .MuiDataGrid-sortIcon": {
                color: "#fff !important"
              },
            }} />
        </PaymentTable>
      </Box>
    </Card>
  );
}

