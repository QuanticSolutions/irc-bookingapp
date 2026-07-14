import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import styled from "@mui/material/styles/styled";


const DialogBox = styled("div")(() => ({
  width: 360,
  padding: "32px",
  textAlign: "center",
  marginLeft: "auto",
  marginRight: "auto"
}));

const Title = styled("h4")(() => ({
  margin: 0,
  marginBottom: "8px",
  textTransform: "capitalize"
}));

const Controller = styled("div")(() => ({
  margin: "8px",
  paddingTop: "8px",
  display: "flex",
  justifyContent: "center"
}));

const StyledButton = styled(Button)(({ theme }) => ({
  margin: "8px",
  paddingLeft: "24px",
  paddingRight: "24px",
  overflow: "hidden",
  borderRadius: "300px",
  transition: "all 250ms",
  "&.yesBtn": {
    "&:hover": {
      color: "#ffffff",
      borderColor: "#222A45 !important",
      background: "#222A45 !important",
      backgroundColor: "#222A45 !important",
      fallbacks: [{ color: "white !important" }]
    }
  },
  "&.noBtn": {
    "&:hover": {
      color: "#ffffff",
      background: `${theme.palette.secondary.main} !important`,
      backgroundColor: `${theme.palette.secondary.main} !important`,
      fallbacks: [{ color: "white !important" }]
    }
  }
}));

export default function ConfirmationDialog({
  open,
  text,
  onYesClick,
  onCloseClick,
  title = "confirm",
  btnTitle
}) {
  return (
    <Dialog maxWidth="xs" open={open}>
      <DialogBox>
        <Title>{title}</Title>
        <p>{text}</p>
        <Controller>
          <StyledButton className="yesBtn" variant="outlined" color="primary" onClick={onYesClick} sx={{ backgroundColor: "#222A45", color: "#fff" }}>
            {btnTitle}
          </StyledButton>
          <StyledButton className="yesBtn" variant="outlined" color="primary" onClick={onCloseClick} sx={{ backgroundColor: "#222A45", color: "#fff" }}>
            Close
          </StyledButton>
        </Controller>
      </DialogBox>
    </Dialog>
  );
}
