import { useState, useEffect } from 'react';
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Table from "@mui/material/Table";
import { DataGrid } from "@mui/x-data-grid";
import { Visibility, Edit, Delete } from "@mui/icons-material";
import { styled } from "@mui/material/styles";
import { Paragraph } from "app/components/Typography";
import moment from "moment-hijri";
import { useLocation } from "react-router-dom";
import ConfirmationDialog from "../../../components/ConfirmationDialog";
import { getEvents, deleteEvent } from "../../../../api/Consumer";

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

const StyledTable = styled(Table)(() => ({
  minWidth: 650,
  "& th": {
    fontWeight: "bold",
  },
  "& td, & th": {
    padding: "11px",
    textAlign: "center",
  },
}));

const EventTable = styled(Table)(() => ({
  minWidth: 400,
  whiteSpace: "pre",
  "& small": {
    width: 50,
    height: 15,
    borderRadius: 500,
    boxShadow: "0 0 2px 0 rgba(0, 0, 0, 0.11), 0 2px 2px 0 rgba(0, 0, 0, 0.24)"
  },
  "& td": { borderBottom: "none" },
  "& td:first-of-type": { paddingLeft: "16px !important" }
}));

const populateEvents = (setEvents, setFilteredEvents, searchTerm) => {
  getEvents()
    .then(
      events => {
        const updatedEvents = events.map(event => ({
          ...event,
          date: moment(event.date).format("DD-MM-YYYY"),
          created_at: moment(event.created_at).format("DD-MM-YYYY")
        }));
        setEvents(updatedEvents);
        setFilteredEvents(updatedEvents)
        if (searchTerm) {
          const filtered = updatedEvents.filter(event => event.invoice?.toString() === searchTerm);
          setFilteredEvents(filtered);
        } else {
          setFilteredEvents(updatedEvents);
        }
      }
    )
}

export default function EventsTable() {

  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const searchTerm = queryParams.get("id");
  const [filterModel, setFilterModel] = useState({
    items: [],
  });

  const handleFilter = (event) => {
    const { value } = event.target;
    if (value == "all") {
      setFilteredEvents(events);
    }
    else if (value == "paid") {
      setFilteredEvents(events.filter(e => e.amount - e.paid == 0));
    }
    else if (value == "pending") {
      setFilteredEvents(events.filter(e => e.amount - e.paid > 0));
    }
    else if (value == "completed") {
      setFilteredEvents(events.filter(e => e.date <= moment(new Date()).format("DD-MM-YYYY")));
    }
    else {
      setFilteredEvents(events.filter(e => e.date > moment(new Date()).format("DD-MM-YYYY")));
    }
  }

  const columns = [
    { field: "id", headerName: "Sr No", flex: 0.5 , headerAlign: "center" },
    { field: "invoice", headerName: "Invoice", flex: 1, headerAlign: "center" },
    { field: "name", headerName: "Name", flex: 1, headerAlign: "center" },
    { field: "title", headerName: "Event Name", flex: 1, headerAlign: "center" },
    { field: "date", headerName: "Date", flex: 1, headerAlign: "center" },
    { field: "created_at", headerName: "Creation Date", flex: 1, headerAlign: "center" },
    { field: "amount", headerName: "Amount", flex: 1, headerAlign: "center" },
    { field: "paid", headerName: "Paid", flex: 1, headerAlign: "center" },
    {
      field: "view", headerName: "View", flex: 1, headerAlign: "center",
      renderCell: (params) => (<a href="event/view" onClick={() => localStorage.setItem("Event Id", params.id)} >
        <Visibility />
      </a >)
    },
    {
      field: "edit", headerName: "Edit", flex: 1, headerAlign: "center",
      renderCell: (params) => (<a href="event/edit" onClick={() => localStorage.setItem("Event Id", params.id)}>
        <Edit />
      </a>)
    },
    {
      field: "delete", headerName: "Delete", flex: 1, headerAlign: "center",
      renderCell: (params) => (<a href="#" onClick={() => { localStorage.setItem("Event Id", params.id); setOpen(true) }}>
        <Delete />
      </a>)
    },
    {
      field: "payment", headerName: "Payment", flex: 1, headerAlign: "center",
      renderCell: (params) => (
        params.row.amount - params.row.paid == 0 ?
          <Paragraph sx={{ textTransform: "capitalize", fontSize: "16px", fontWeight: "bold", background: "green", color: "#fff", padding: "0", borderRadius: "10px", "@media (max-width: 768px)": { fontSize: "11px" } }}>Paid</Paragraph>
          : <Paragraph sx={{ textTransform: "capitalize", fontSize: "16px", fontWeight: "bold", background: "#e32f35", color: "#fff", padding: "0", borderRadius: "10px", "@media (max-width: 768px)": { fontSize: "11px" } }}>Pending</Paragraph>
      )
    },
  ];

  useEffect(
    () => {
      populateEvents(setEvents, setFilteredEvents, searchTerm)
    },
    []
  )

  return (
    <Card elevation={3} sx={{ pt: "20px", mb: 3 }}>
      <CardHeader>
        <Title>Events</Title>
        <Select size="small" defaultValue="all" onChange={handleFilter}>
          <MenuItem value="all">All</MenuItem>
          <MenuItem value="completed">Completed</MenuItem>
          <MenuItem value="coming">Upcoming</MenuItem>
          <MenuItem value="paid">Payment Completed</MenuItem>
          <MenuItem value="pending">Payment Pending</MenuItem>
        </Select>
      </CardHeader>

      <Box overflow="auto">
        <EventTable>
          <DataGrid rows={filteredEvents} columns={columns}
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
          <ConfirmationDialog open={open} text="Delete Event" title="Confirmation" btnTitle="Yes" onYesClick={() => { setOpen(false); deleteEvent(localStorage.getItem("Event Id")).then(e => window.location.href = "/events") }} onCloseClick={() => setOpen(false)} />
        </EventTable>
      </Box>
    </Card>
  );
}

