import { useContext } from "react";
import{ Box ,Typography,styled} from "@mui/material";
import { Search,MoreVert } from "@mui/icons-material";  

import { AccountContext } from "../../../context/AccountProvider";
const Header=styled(Box)`
height:40px;
background:#ededed;
padding:8px 16px;
display:flex;
align-items:center;
padding-top:60px;
`

const Image= styled('img')({
    width:40,
    height:40,
    objectFit:'cover',
    borderRadius:'50%',
})


const Name=styled(Typography)`
margin-left:12px !important;
`
const Status=styled(Typography)`
margin-left:12px !important;
font-size:12px;
color:rgba(0,0,0,0.6);
`
const RightContainer=styled(Box)`
margin-left:auto;
& > svg {
   padding:8px;
   font-size:24px;
   color:#000;
}
`

const ChatHeader = ({ person }) => {
   
   const {activeUsers}=useContext(AccountContext);

    return(
       <Header>
          <Image src={person.picture} alt="dp"/>
          <Box>
            <Name>{person.name}</Name>
            <Status>{activeUsers?.find(user=>user.sub===person.sub)?'online':'offline'}</Status>
          </Box>
          <RightContainer>
            <Search/>
            <MoreVert/>
          </RightContainer>
       </Header>
    )
}


export default ChatHeader;






// // // // new


// import { useContext } from "react";
// import { Box, Typography, styled } from "@mui/material";
// import { Search, MoreVert } from "@mui/icons-material";

// import { AccountContext } from "../../../context/AccountProvider";

// // ✅ Header container
// const Header = styled(Box)`
//   height: 44px;
//   background: #ededed;
//   padding: 8px 16px;
//   display: flex;
//   align-items: center;
// `;

// // ✅ Profile image
// const Image = styled("img")({
//   width: 40,
//   height: 40,
//   objectFit: "cover",
//   borderRadius: "50%",
// });

// // ✅ Name and Status wrapper
// const InfoBox = styled(Box)`
//   display: flex;
//   flex-direction: column;
//   margin-left: 12px;
// `;

// // ✅ Name text
// const Name = styled(Typography)`
//   font-size: 14px;
//   font-weight: 500;
// `;

// // ✅ Status text
// const Status = styled(Typography)`
//   font-size: 12px;
//   color: rgba(0, 0, 0, 0.6);
// `;

// // ✅ Right-side icons
// const RightContainer = styled(Box)`
//   margin-left: auto;
//   display: flex;
//   align-items: center;
//   gap: 4px;

//   & > svg {
//     padding: 8px;
//     font-size: 24px;
//     color: #000;
//     cursor: pointer;
//     border-radius: 50%;

//     &:hover {
//       background: rgba(0, 0, 0, 0.1);
//     }
//   }
// `;

// const ChatHeader = ({ person }) => {
//   const { activeUsers } = useContext(AccountContext);

//   return (
//     <Header>
//       <Image src={person.picture} alt="dp" />
//       <InfoBox>
//         <Name>{person.name}</Name>
//         <Status>
//           {activeUsers?.find((user) => user.sub === person.sub)
//             ? "online"
//             : "offline"}
//         </Status>
//       </InfoBox>
//       <RightContainer>
//         <Search />
//         <MoreVert />
//       </RightContainer>
//     </Header>
//   );
// };

// export default ChatHeader;
