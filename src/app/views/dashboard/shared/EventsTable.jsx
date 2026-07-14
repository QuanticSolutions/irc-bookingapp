import { useState, useEffect } from 'react';
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Table from "@mui/material/Table";
import TableContainer from "@mui/material/TableContainer";
import TableRow from "@mui/material/TableRow";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import Paper from "@mui/material/Paper";
import { styled } from "@mui/material/styles";
import moment from "moment-hijri";
import { getEvents } from "../../../../api/Consumer";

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



export default function EventsTable() {
  const [events, setEvents] = useState([]);
  
  useEffect(() => {
    getEvents().then(data=>{console.log(data); setEvents(data)});
    console.log(events)
  }, []);

  return (
    <Card elevation={3} sx={{ pt: "20px", mb: 3 }}>
      <CardHeader>
        <Title>Events Today</Title>
      </CardHeader>

      <TableContainer component={Paper}>
        <StyledTable>
          <TableHead>
            <TableRow sx={{ backgroundColor:"#222A45" }}>
              <TableCell sx={{ px: 3, color: "#fff", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" }  }}>Invoice</TableCell>
              <TableCell sx={{ px: 3, color: "#fff", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" }  }}>Name</TableCell>
              <TableCell sx={{ px: 3, color: "#fff", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" }  }}>Start Time</TableCell>
              <TableCell sx={{ px: 3, color: "#fff", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" }  }}>End Time</TableCell>
              <TableCell sx={{ px: 3, color: "#fff", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" }  }}>Location</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {events.map((event, index) => {
              if (moment(event.date).format("DD-MM-YYYY") === moment(new Date()).format("DD-MM-YYYY")) {
                return (
                  <TableRow key={index} sx={{ "&:hover td": { backgroundColor: "#9AA1CC" }}} hover>
                    <TableCell sx={{ px: 3, textTransform: "capitalize", fontSize:"15px", "@media (max-width: 768px)": { fontSize: "11px" }  }}>{event.invoice}</TableCell>
                    <TableCell sx={{ px: 3, textTransform: "capitalize", fontSize:"15px", "@media (max-width: 768px)": { fontSize: "11px" }  }}>{event.name}</TableCell>
                    <TableCell sx={{ px: 3, textTransform: "capitalize", fontSize:"15px", "@media (max-width: 768px)": { fontSize: "11px" }  }}>{event.start}</TableCell>
                    <TableCell sx={{ px: 3, textTransform: "capitalize", fontSize:"15px", "@media (max-width: 768px)": { fontSize: "11px" }  }}>{event.end}</TableCell>
                    <TableCell sx={{ px: 3, textTransform: "capitalize", fontSize:"15px", "@media (max-width: 768px)": { fontSize: "11px" }  }}>{event.location}</TableCell>
                  </TableRow>
                );
              }
              return null;
            })}
          </TableBody>
        </StyledTable>
      </TableContainer>
    </Card>
  );
}

