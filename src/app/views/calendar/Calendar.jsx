import React, { useState, useEffect } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import { Card, Slider } from "@mui/material";
import { TextField, Button, Table, TableHead, TableRow, TableCell, TableBody, styled, Box, Typography } from '@mui/material';
import { Span } from "app/components/Typography";
import moment from "moment-hijri";
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { isAuthenticated, getEvents } from "../../../api/Consumer";
import { useNavigate } from 'react-router-dom';


const Container = styled("div")(({ theme }) => ({
  margin: "30px",
  [theme.breakpoints.down("sm")]: { margin: "15px", "@media (max-width: 768px)": { fontSize: "11px" } },
  "& .breadcrumb": {
    marginBottom: "30px",
    [theme.breakpoints.down("sm")]: { marginBottom: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }
  }
}));

const CardHeader = styled(Box)(() => ({
  display: "flex",
  paddingLeft: "24px",
  paddingRight: "24px",
  marginBottom: "12px",
  alignItems: "center",
  gap: "1rem",
  justifyContent: "space-between",
  flexWrap: "wrap"
}));

const Title = styled("span")(() => ({
  fontSize: "1rem",
  fontWeight: "500",
  textTransform: "capitalize"
}));

const AgendaTable = styled(Table)(() => ({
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


const CustomEvent = ({ event }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/events/?id=${event.invoice}`);
  };

  return (
    <Typography
      sx={{ cursor: 'pointer', textDecoration: 'underline' }}
      onClick={handleClick}
    >
      {event.title || event.name}
    </Typography>
  );
};

function EventCalendar() {

  const [currentView, setCurrentView] = useState("month");
  const [events, setEvents] = useState([]);
  const localizer = momentLocalizer(moment);
  const [calendarDate, setCalendarDate] = useState(new Date());
  const [selectedSearchDate, setSelectedSearchDate] = useState(null);
  const [startDate, setStartDate] = useState(moment(new Date()).format("DD-MM-YYYY"));
  const [endDate, setEndDate] = useState(moment(new Date()).format("DD-MM-YYYY"));
  const [filteredEvents, setFilteredEvents] = useState([]);

  // Load hijri offset from localStorage on mount
  const [hijriOffset, setHijriOffset] = useState(() => {
    const saved = localStorage.getItem("hijriOffset");
    return saved !== null ? Number(saved) : -1;
  });

  const handleHijriOffsetChange = (e, newValue) => {
    setHijriOffset(newValue);
    localStorage.setItem("hijriOffset", newValue);
  };

  useEffect(() => {
    if (!isAuthenticated()) {
      window.location.href = "/session/signin";
    }
    getEvents().then(setEvents);
  }, []);

  const eventStyleGetter = (event) => {
    const style = {
      backgroundColor: "#222A45",
      color: "fff",
      border: "none",
      padding: "0.5rem",
      fontSize: "1rem",
      minWidth: currentView == "day" ? "50%" : currentView == "week" ? "105%" : "100%",
      maxWidth: currentView == "day" ? "50%" : currentView == "week" ? "105%" : "100%",
      minHeight: currentView == "month" ? "auto" : "2rem",
      display: "flex",
      alignItems: "center",
      textAlign: "center",
      left: "-20rem"
    };
    return { style };
  };

  const handleFilter = () => {
    let newEvents = [];
    events.map(event => {
      if (new Date(event.date) >= moment(startDate, "DD-MM-YYYY").toDate() && new Date(event.date) <= moment(endDate, "DD-MM-YYYY").toDate()) {
        newEvents.push(event);
      }
    });
    setFilteredEvents(newEvents);
  };

  const parseCustomDate = (dateStr, timeStr) => {
    const [hours, minutes] = timeStr.split(":").map(Number);
    const [day, month, year] = dateStr.split("-").map(Number);
    return new Date(year, month - 1, day, hours, minutes);
  };

  const dayPropGetter = (date) => {
    const day = date.getDate();
    let backgroundColor = day % 2 === 0 ? "#f0f4f8" : "#fff";

    if (selectedSearchDate &&
      date.getDate() === selectedSearchDate.getDate() &&
      date.getMonth() === selectedSearchDate.getMonth() &&
      date.getFullYear() === selectedSearchDate.getFullYear()) {
      backgroundColor = "#a9f6d1";
    }

    return {
      style: {
        backgroundColor,
        border: selectedSearchDate &&
          date.getDate() === selectedSearchDate.getDate() &&
          date.getMonth() === selectedSearchDate.getMonth() &&
          date.getFullYear() === selectedSearchDate.getFullYear()
          ? "2px solid #093b23" : "none",
      },
    };
  };

  const handleDateChange = (e) => {
    const dateValue = e.target.value;

    if (!dateValue || dateValue === '') {
      setSelectedSearchDate(null);
      return;
    }

    const selectedDate = new Date(dateValue);

    if (isNaN(selectedDate.getTime())) {
      setSelectedSearchDate(null);
      return;
    }

    setCalendarDate(selectedDate);
    setSelectedSearchDate(selectedDate);
  };

  const formatHijriDate = (date) => moment(date).add(hijriOffset, "days").format("iDD/iMMMM");
  const formatGregorianDate = (date) => moment(date).format("DD/MMM");

  return (
    <Container>
      <Box>
        {currentView != "agenda" ?
          <Card sx={{ p: 2, overflow: "scroll" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 3, mb: 1, flexWrap: "wrap" }}>
              <TextField
                type="date"
                onChange={handleDateChange}
                label="Select Date"
                fullWidth={window.innerWidth <= '768' ? true : false}
                slotProps={{ inputLabel: { shrink: true } }}
              />
              <Box sx={{ minWidth: 220 }}>
                <Typography variant="caption" sx={{ color: "#555" }}>
                  Hijri Date Offset: <strong>{hijriOffset > 0 ? `+${hijriOffset}` : hijriOffset}</strong> day(s)
                </Typography>
                <Slider
                  value={hijriOffset}
                  min={-2}
                  max={2}
                  step={1}
                  marks={[
                    { value: -2, label: "-2" },
                    { value: -1, label: "-1" },
                    { value: 0, label: "0" },
                    { value: 1, label: "+1" },
                    { value: 2, label: "+2" },
                  ]}
                  onChange={handleHijriOffsetChange}
                  sx={{ color: "#222A45" }}
                />
              </Box>
            </Box>
            <Calendar
              localizer={localizer}
              events={events.map(event => ({
                ...event,
                event: event.date,
                start: parseCustomDate(moment(event.date).format("DD-MM-YYYY"), event.start),
                end: parseCustomDate(moment(event.date).format("DD-MM-YYYY"), event.end),
              }))}
              view={currentView}
              defaultView="agenda"
              views={["agenda", "week", "day", "month"]}
              date={moment(calendarDate).format('MM-DD-YYYY')}
              startAccessor="start"
              endAccessor="end"
              onView={(view) => setCurrentView(view)}
              onNavigate={(date) => setCalendarDate(date)}
              style={{
                height: currentView === "agenda" ? 450 : 550,
                width: window.innerWidth <= "768" ? 1100 : "auto",
                color: "#222A45",
                transition: "height 0.3s ease-in-out",
                fontSize: 17,
              }}
              slotPropGetter={(date) => ({
                style: {
                  minHeight: '2rem',
                  minWidth: '6rem',
                  display: 'flex',
                  overFlowX: "scroll"
                },
              })}
              eventPropGetter={eventStyleGetter}
              dayPropGetter={dayPropGetter}
              components={{
                event: CustomEvent,
                month: {
                  dateHeader: ({ date }) => (
                    <div style={{ display: "flex", justifyContent: "space-between", paddingLeft: "0.3rem", paddingRight: "0.1rem" }}>
                      <div style={{ float: "left" }} onClick={() => { setCurrentView("day"); setCalendarDate(date) }}>{formatGregorianDate(date)}</div>
                      <div style={{ float: "right" }}>{formatHijriDate(date)}</div>
                    </div>
                  ),
                  header: ({ date, label }) => (
                    <div style={{ color: "#fff", fontWeight: "bold", textAlign: "center", minHeight: "100%", width: "100%", flexDirection: "column" }}>
                      {label}
                    </div>
                  )
                },
                week: {
                  header: ({ date, label }) => (
                    <div style={{ color: "#fff", fontWeight: "bold", textAlign: "center", minHeight: "100%", width: "100%", flexDirection: "column" }}>
                      {label}
                    </div>
                  ),
                },
              }}
              formats={{
                weekdayFormat: 'DD MMMM',
                agendaDateFormat: 'DD MMMM, YYYY',
                dayHeaderFormat: 'DD MMMM',
                weekHeaderFormat: 'DD MMMM',
                agendaHeaderFormat: ({ start, end }) => {
                  return `${moment(start).format('DD MMMM')} - ${moment(end).format('DD MMMM, YYYY')}`;
                },
              }}
            />
          </Card> :
          currentView == "agenda" ?
            <Card elevation={3} sx={{ pt: "20px", mb: 3, overflow: "scroll" }}>
              <CardHeader display="flex" justifyContent="center" flexWrap="wrap">
                <Title>Agenda View</Title>
                <Box display="flex" gap={2} flexWrap="wrap" alignItems="center">
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DatePicker
                      label="Select Start Date"
                      onChange={(date) => { setStartDate(moment(date.$d).format("DD-MM-YYYY")) }}
                      format="DD/MM/YYYY"
                      textField={(params) => <TextField {...params} fullWidth />}
                    />
                  </LocalizationProvider>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DatePicker
                      label="Select End Date"
                      onChange={(date) => { setEndDate(moment(date.$d).format("DD-MM-YYYY")) }}
                      format="DD/MM/YYYY"
                      textField={(params) => <TextField {...params} fullWidth />}
                    />
                  </LocalizationProvider>
                  <Button variant="contained" onClick={() => handleFilter()} sx={{ border: "1px solid #222A45", borderRadius: "10", backgroundColor: "#222A45", boxShadow: "none", minWidth: "5rem", maxHeight: "2rem" }}>
                    <Span sx={{ textTransform: "capitalize" }}>Search</Span>
                  </Button>
                </Box>
                <Box display="flex" flexWrap="wrap" gap={2}>
                  <Button variant="contained" onClick={() => setCurrentView('agenda')} sx={{ border: "1px solid #222A45", borderRadius: "10", backgroundColor: "#222A45", boxShadow: "none", minWidth: "5rem" }}>
                    <Span sx={{ textTransform: "capitalize" }}>Agenda</Span>
                  </Button>
                  <Button variant="contained" onClick={() => setCurrentView('week')} sx={{ border: "1px solid #222A45", borderRadius: "10", backgroundColor: "#fff", color: "#222A45", boxShadow: "none", minWidth: "5rem", '&:hover': { backgroundColor: "#222A45", color: "#fff" } }}>
                    <Span sx={{ textTransform: "capitalize" }}>Week</Span>
                  </Button>
                  <Button variant="contained" onClick={() => setCurrentView('day')} sx={{ border: "1px solid #222A45", borderRadius: "3", backgroundColor: "#fff", color: "#222A45", boxShadow: "none", minWidth: "5rem", '&:hover': { backgroundColor: "#222A45", color: "#fff" } }}>
                    <Span sx={{ textTransform: "capitalize" }}>Day</Span>
                  </Button>
                  <Button variant="contained" onClick={() => setCurrentView('month')} sx={{ border: "1px solid #222A45", borderRadius: "3", backgroundColor: "#fff", color: "#222A45", boxShadow: "none", minWidth: "5rem", '&:hover': { backgroundColor: "#222A45", color: "#fff" } }}>
                    <Span sx={{ textTransform: "capitalize" }}>Month</Span>
                  </Button>
                </Box>
              </CardHeader>
              <Box overflow="auto">
                <AgendaTable>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: "#222A45" }}>
                      <TableCell colSpan={2} align="center" sx={{ px: 3, color: "#fff", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }}>Date</TableCell>
                      <TableCell colSpan={2} align="center" sx={{ px: 3, color: "#fff", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }}>Time</TableCell>
                      <TableCell colSpan={2} align="center" sx={{ px: 3, color: "#fff", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }}>Name</TableCell>
                      <TableCell colSpan={2} align="center" sx={{ px: 3, color: "#fff", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }}>Venue</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredEvents.map((event, index) => (
                      <TableRow key={index} sx={{ "&:hover td": { backgroundColor: "#9AA1CC" } }} hover>
                        <TableCell colSpan={2} align="center" sx={{ px: 3, textTransform: "capitalize", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }}>
                          {moment(event.date).format("DD-MM-YYYY")}
                        </TableCell>
                        <TableCell align="center" colSpan={2} sx={{ px: 3, textTransform: "capitalize", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }}>
                          {moment(event.start, "HH:mm").format("hh:mm A")} - {moment(event.end, "HH:mm").format("hh:mm A")}
                        </TableCell>
                        <TableCell sx={{ px: 3, textTransform: "capitalize", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }} align="center" colSpan={2}>
                          {event.title}
                        </TableCell>
                        <TableCell sx={{ px: 3, textTransform: "capitalize", fontSize: "15px", "@media (max-width: 768px)": { fontSize: "11px" } }} align="center" colSpan={2}>
                          {event.location}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </AgendaTable>
              </Box>
            </Card> :
            <></>
        }
      </Box>
    </Container>
  );
}

export default EventCalendar;