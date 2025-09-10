// import { useEffect } from "react";
import { Box, InputBase, styled } from "@mui/material";

import { EmojiEmotionsOutlined, AttachFile, Mic   } from '@mui/icons-material';//(CleaningServices)
// import { uploadFile } from "../../../service/api";



const Container = styled(Box)`
    height:55px;
    background:#ededed;;
    display:flex;
    width:100%;
    align-items:center;
    padding:0 15px;
    & > * {
        margin:5px;
        color:#919191;
        }
    
`
const Search = styled(Box)`
    background:#FFFFFF;
    border-radius:18px;
    width:calc(94% - 100px);
`

const InputField = styled(InputBase)`
    width:100%;
    padding:20px;
    height:10px;
    padding-left:25px;
    font-size:14px;
    `

const ClipIcon = styled(AttachFile)`
    transform:rotate(40deg);
    `


const Footer = ({ sendText, setValue, value }) => {  //(),file,setFile)

    // useEffect(()=>{
    //        const getImage=async()=>{
    //         if(file){
    //             console.log("file received");
                
    //             const data=new FormData();
    //             data.append("name",file.name);
    //             data.append("file",file);

    //             await uploadFile(data);
    //         }
    //        }
    //        getImage();
    // },[file])

    // const onFileChange = (e) => {
    //     setFile(e.target.files[0]);
    //     setValue(e.target.files[0].name);
    // }


    return (
        <Container>
            <EmojiEmotionsOutlined />
                <ClipIcon />
            <Search>
                {/* <InputField
            placeholder="Type a message"
            onChange={(e)=>setText(e.target.value)}
             onKeyDown={() => sendText()} 
            /> */}

                <InputField
                    placeholder="Type a message"
                    onChange={(e) => setValue(e.target.value)}
                    onKeyDown={(e) => sendText(e)}
                    value={value}
                />


            </Search>
            <Mic />
        </Container>
    )
}

export default Footer;