import socketIOClient from "socket.io-client";
import url from './config'
const socket = socketIOClient(url);

export default socket