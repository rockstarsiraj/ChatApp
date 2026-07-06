const EventEmitter=require("events");
class ChatRoom extends EventEmitter{
    constructor(){
        super();
        this.users=new Set();
    }
    join(user){
       this.users.add(user);
       this.emit('join',user);
    }
    sendMessage(user,Message){
        if(this.users.has(user)){
            this.emit('message',user,Message);
        }else{
            console.log(`${user} is not in chat`);
        }
    }
    leave(user){
        if(this.users.has(user)){
            this.users.delete(user);
            this.emit('leave',user);
        }
    }
}
module.exports=ChatRoom;
