import { GoogleOAuthProvider } from '@react-oauth/google';

//components
import Messenger from "./components/Messenger";
import AccountProvider from './context/AccountProvider'; 

function App() {

   const clientId= '701633409530-p72mulm0dj0rlfojbic4jt2uampp7969.apps.googleusercontent.com'
  
  return (
     <GoogleOAuthProvider clientId={clientId}>
      <AccountProvider >
        <Messenger />
      </AccountProvider>
      </GoogleOAuthProvider >  
       );
}

export default App;
