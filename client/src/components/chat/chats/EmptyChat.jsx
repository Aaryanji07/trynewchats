

import {emptyChatImage} from '../../../constants/data.js';
import { Box, styled, Typography ,Divider} from '@mui/material';
const Component=styled(Box)`
    background:#f8f9fa;
    padding:30px 0;
    text-align:center;
`
const Container=styled(Box)`
padding:0 200px;
`
const Image=styled('img')({
  width:400,
    marginTop:100
});

const Title=styled(Typography)`
font-size:32px;
margin:25px 0 10px 0;
font-family:inherit;
font-weight:00;
color:#41525d;
`
  const Subtitle=styled(Typography)`
font-size:14px;
font-family:inherit;
font-weight400;
color:#667781;
`

const EmptyChat = () => {
    return (
      <Component>
        <Container>
            <Image src={emptyChatImage} alt="empty" />
            <Title>WhatsApp Web</Title>
            <Subtitle>Now send and receive messages without keeping your phone online.</Subtitle>
            <Subtitle>Use WhatsApp on up to 4 linked devices and 1 phone at the same time.</Subtitle>
            <Divider/>
        </Container>
      </Component>
    );
};

export default EmptyChat;