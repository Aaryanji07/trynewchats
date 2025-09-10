import { useContext ,useState} from "react";
import { Box, styled } from "@mui/material";


// import{chat as MessageIcon} from "../../../context/AccountProvider"
import ChatIcon from "@mui/icons-material/Chat";
//  import MoreVertIcon from "@mui/icons-material/MoreVert";

import { AccountContext } from "../../../context/AccountProvider"; 
//components
import HeaderMenu from "./HeaderMenu";
import InfoDrawer from "../../../drawer/InfoDrawer";


const Component = styled(Box)`
  height: 45px;
  background-color: #ededed;
  padding: 8px 16px;
  display: flex;
  align-items: center;
  padding-top:50px;
`;

const Wrapper = styled(Box)`
  margin-left: auto;
    & > * {
    margin-left: 1px;
    padding: 8px;
    color: #000;
  };
  & :first-of-type {
   font-size: 22px;
   margin-right: 4px;
   margin-top: 3px;
  }
`;

const Image = styled('img')({
  height: 40,
  width: 40,
  borderRadius: '50%',
});

const Header = () => {

  const [openDrawer,setOpenDrawer] = useState(false);

  const { account } = useContext(AccountContext);

const toggleDrawer = () => {
    setOpenDrawer(true);
  };
  
  return (
    <>
    <Component>
      <Image 
        src={account?.picture || "/images/default-dp.png"} 
        alt="dp" onClick={() => toggleDrawer()}
      />
      <Wrapper>
        <ChatIcon />
        <HeaderMenu setOpenDrawer={setOpenDrawer} />
      </Wrapper>
    </Component>
    <InfoDrawer open={openDrawer} setOpen={ setOpenDrawer} />
    </>
  );
};

export default Header;
