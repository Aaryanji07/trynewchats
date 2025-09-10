import { useContext } from 'react';
import {Dialog,Box,styled} from '@mui/material';
import { AccountContext } from '../../context/AccountProvider';
//components
import Menu from './menu/menu';
import EmptyChat from './chats/EmptyChat'; 
import ChatBox from './chats/ChatBox';

const Component=styled(Box)`
  display:flex;
  
`

const LeftComponent=styled(Box)`
 min-width:450px;
 
`   
const RightComponent=styled(Box)`
  width:73%;
  min-width:300px;
  height:100%;
  border-left:1px solid rgba(0,0,0,0.14);
`

const Dialogstyle={
    marginTop:'20px',
  height:'95%',
  width:'100%',
  maxWidth:'100%',
  maxHeight:'100%',
  borderRadius:'12px',
  boxShadow:'none',
  overflow:'hidden',
}


const ChatDialog = () => {

  const {person}=useContext(AccountContext);
  return (
    <Dialog 
    open={true} 
    PaperProps={{sx:Dialogstyle}}
    hideBackdrop={true}
    maxWidth={'md'}
    >
        <Component>
        <LeftComponent>
               <Menu />
        </LeftComponent>
        <RightComponent>
            {Object.keys(person).length ? <ChatBox /> : <EmptyChat />}
        </RightComponent>
        </Component>
    </Dialog>
  );
};

export default ChatDialog;
