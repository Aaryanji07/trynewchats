import { Drawer, Typography ,Box, styled} from "@mui/material";

import ArrowBackIcon from '@mui/icons-material/ArrowBack';

//Components
import Profile from "./Profile";



const Header=styled(Box)`
  background-color: #008069;
  height:107px;
  color:#ffffff;
    display:flex;
    & > svg, & > p {
      margin-top: auto;
      padding: 15px;
      font-weight: 600;
    }
`
const Component=styled(Box)`
background-color: #ededed;
height:100%;
`
const Text=styled(Typography)`
  font-weight: 18px;
`

const drawerStyle = {
    left: 20,
    top: 17,
    height: '95%',
    width: '30%',
    boxShadow: 'none',
};
const InfoDrawer = ({open,setOpen}) => {

    const handleClose=()=>{
        setOpen(false);
    }
    return (
        
            <Drawer
                 open={open}
                 onClose={handleClose}
                 PaperProps={{ sx: drawerStyle }}
                 style={{ zIndex: 1500 }}
                 >
               <Header>
                       <ArrowBackIcon onClick={()=>setOpen(false)}/>
                       <Text>Profile</Text>
                </Header>
                <Component>
                    <Profile />
                </Component>
            </Drawer>
        
    );
};
export default InfoDrawer;