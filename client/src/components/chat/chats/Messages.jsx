import { useContext, useState, useEffect,useRef} from "react";

import { Box, styled } from "@mui/material";
import { AccountContext } from '../../../context/AccountProvider';
import { getMessages, newMessage } from '../../../service/api';


//components
import Footer from "./Footer";
import Message from "./Message.jsx";



const Wrapper = styled(Box)`
    background-image:url(${'https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png'});
    background-size:50%;
    `

const Component = styled(Box)`
    height:80vh;
    overflow-y:scroll;
    `

    const Container=styled(Box)`
    padding:1px 80px;
    `

const Messages = ({ person, conversation }) => {

    const [value, setValue] = useState('');
    const [messages, setMessages] = useState([]);
 
    // const [file,setFile]=useState();
    const [incomingMessage,setIncomingMessage]=useState(null);
       const scrollRef=useRef();
    const { account ,socket,newMessageFlag,setNewMessageFlag} = useContext(AccountContext);

 

  //socket message
    useEffect(()=>{
        socket.current.on('getMessage',data=>{
               setIncomingMessage({
                ...data,  //data ko set kara
                createdAt: Date.now()   // timestemps
               })
        })
    })


    useEffect(() => {
        const getMessageDetails = async () => {
            let data = await getMessages(conversation._id);
            setMessages(data);
        }
        getMessageDetails();

    }, [conversation?._id,person._id,newMessageFlag])

      useEffect(()=>{
          scrollRef.current?.scrollIntoView({transition:'smooth'})

      },[messages]);



    // const sendText = async(e) => {
    //     const code = e.keyCode || e.which;
    //     if (code === 13) {
    //          let message={
    //             senderId: account.sub,
    //             receiverId: person.sub,
    //             conversationId: conversation._id,
    //             type:'text',
    //             text:value
    //          }
    //       await  newMessage(message);
    //   setValue('');
    //     }
    // };
  // real message idhr set karne honge
    useEffect(()=>{
        incomingMessage && conversation?.members?.includes(incomingMessage.senderId) &&
        setMessages(prev=> [...prev,incomingMessage])
    },[incomingMessage,conversation])


    const sendText = async (e) => {
        const code = e.keyCode || e.which;
        if (code === 13) {
            if (!account?.sub || !person?.sub || !conversation?._id) {
                console.warn("Missing account, person, or conversation");
                return;
            }
         
            let message = {
                senderId: account.sub,
                receiverId: person.sub,
                conversationId: conversation._id,
                type: 'text',
                text: value
            }
        socket.current.emit('sendMessage',message);

            await newMessage(message);
            setValue('');
            setNewMessageFlag(prev=>!prev);
        }
    };

    return (
        <Wrapper>
            <Component>
                {
                    messages && messages.map(message=>(
                        <Container ref={scrollRef}>
                         <Message message={message}/> 
                        </Container>
                    ))
                 
                }
            </Component>
            <Footer
                sendText={sendText}
                setValue={setValue}
                value={value}
                // file={file}
                // setFile={setFile}
            />
        </Wrapper>
    )
}

export default Messages;