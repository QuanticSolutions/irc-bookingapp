import { useState, useEffect } from 'react';
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Table from "@mui/material/Table";
import { DataGrid } from "@mui/x-data-grid";
import { styled } from "@mui/material/styles";
import { Paragraph } from "app/components/Typography";
import moment from "moment-hijri";
import { getEvents } from "../../../../api/Consumer";

const CardHeader = styled(Box)(() => ({
  display: "flex",
  paddingLeft: "24px",
  paddingRight: "24px",
  marginBottom: "11px",
  alignItems: "center",
  justifyContent: "space-between"
}));

const Title = styled("span")(() => ({
  fontSize: "1rem",
  fontWeight: "500",
  textTransform: "capitalize"
}));

const EventTable = styled(Table)(() => ({
  minWidth: 400,
  whiteSpace: "pre",
  "& td": { borderBottom: "none" },
  "& td:first-of-type": { paddingLeft: "30px !important" }
}));

const populateEvents = (setCanceledEvents) => {
  getEvents()
    .then(events => {
      const canceled = events
        .filter(event => event.is_canceled === 1)
        .map(event => ({
          ...event,
          date: moment(event.date).format("DD-MM-YYYY"),
          created_at: moment(event.created_at).format("DD-MM-YYYY")
        }));
      setCanceledEvents(canceled);
    });
};

export default function CanceledEventsTable() {
  const [canceledEvents, setCanceledEvents] = useState([]);

  const columns = [
    { field: "invoice",    headerName: "Invoice",       flex: 1, headerAlign: "center" },
    { field: "name",       headerName: "Name",          flex: 1, headerAlign: "center" },
    { field: "title",      headerName: "Event Name",    flex: 1, headerAlign: "center" },
    { field: "date",       headerName: "Date",          flex: 1, headerAlign: "center" },
    { field: "created_at", headerName: "Creation Date", flex: 1, headerAlign: "center" },
    { field: "amount",     headerName: "Amount",        flex: 1, headerAlign: "center" },
    { field: "paid",       headerName: "Paid",          flex: 1, headerAlign: "center" },
  ];

  useEffect(() => {
    populateEvents(setCanceledEvents);
  }, []);

  return (
    <Card elevation={3} sx={{ pt: "20px", mb: 3, mx: "24px", mt:"20px"}}>
      <CardHeader>
        <Title>Canceled Events</Title>
        <Paragraph sx={{ fontWeight: "bold", fontSize: "1rem" }}>
          Total: {canceledEvents.length}
        </Paragraph>
      </CardHeader>

      <Box overflow="auto">
        <EventTable>
          <DataGrid
            rows={canceledEvents}
            columns={columns}
            pageSize={5}
            sx={{
              width: "100%",
              "@media (max-width: 1440px)": { width: "100%", overflow: "scroll" },
              "@media (max-width: 768px)":  { width: "185%", overflow: "scroll" },
              "@media (max-width: 425px)":  { width: "290%", overflow: "scroll" },
              "@media (max-width: 375px)":  { width: "320%", overflow: "scroll" },
              "@media (max-width: 320px)":  { width: "340%", overflow: "scroll" },
              "& .MuiDataGrid-columnHeaders":  { background: "#222A45 !important" },
              "& .MuiDataGrid-columnHeader":   { background: "#222A45 !important", color: "#fff !important", borderWidth: "0 !important" },
              "& .MuiDataGrid-cell":           { textAlign: "center !important" },
              "& .MuiDataGrid-menuIconButton": { color: "#fff !important" },
              "& .MuiDataGrid-sortIcon":       { color: "#fff !important" },
            }}
          />
        </EventTable>
      </Box>
    </Card>
  );
}