import { useContext } from "react";

import { Box, Dialog ,Typography,List,ListItem,styled} from "@mui/material";

import { qrCodeImage } from "../../constants/data";

import { AccountContext } from "../../context/AccountProvider";
import { addUser } from "../../service/api";

import { GoogleLogin } from "@react-oauth/google";

import { jwtDecode } from "jwt-decode";



const ImgComponent = styled(Box)`
  display: flex;
`
const ImgComtainer=styled(Box)`
padding:56px 0 56px 56px;
`
 const QRCode=styled('img')({
  height:264,
  width:264,
  margin:'50px 50px 0 50px'
})

const Title=styled(Typography)`
  font-size: 26px;
  color: #525252;
  font-weight: 300;
  font-family: inherit;
  margin-bottom:25px;
   margin-right: 15px; 
  white-space: nowrap;
`
const StyledList=styled(List)`
  & > li {
    padding: 0;
    margin-top: 15px;
    font-size: 14px;
    line-height: 20px;  
    color: #4a4a4a;
    }
`

const Dialogstyle={
    marginTop:'12%',
  height:'96%',
  width:'60%',
  maxWidth:'100%',
  maxHeight:'100%',
  boxShadow:'none',
  overflow:'hidden',
}

const LoginDialog = () => {

  const { setAccount } = useContext(AccountContext);

  const onLoginSuccess = async(res) => {
    const decoded = jwtDecode(res.credential);
    setAccount(decoded);
    await addUser(decoded);
  };

  const onLoginError = (error) => {
    console.error("Login failed:", error);
  };

  return (
    <Dialog 
    open={true}
    PaperProps={{sx:Dialogstyle}}
    hideBackdrop={true}
    >
      <ImgComponent>
        <ImgComtainer>
          <Title>To use WhatsApp on your computer:</Title>
          <StyledList>
            <ListItem>1. Open WhatsApp on your phone</ListItem>
            <ListItem>2. Tap Menu or Settings and select Linked Devices</ListItem>
            <ListItem>3. Point your phone to this screen to capture the code</ListItem>
            </StyledList>

        </ImgComtainer>
        <Box style={{position:'relative'}}>
              <QRCode src={qrCodeImage} alt="QR Code" />
              <Box style={{position:'absolute',top:'50%',transform:'translateX(25%)'}}>
                <GoogleLogin
                onSuccess={onLoginSuccess}
                onError={onLoginError}
                />
              </Box>
          
        </Box>
      </ImgComponent>

    </Dialog>
  );
};

export default LoginDialog;

