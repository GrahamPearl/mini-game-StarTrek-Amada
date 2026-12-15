// Room relay client with bounded exponential reconnect.
export class NetClient{
 constructor(onMessage,onStatus){this.ws=null;this.id=crypto.randomUUID?.()||Math.random().toString(36).slice(2);this.onMessage=onMessage;this.onStatus=onStatus;this.room='sector-a';this.isHost=false;this.settings=null;this.retry=null;this.retryDelay=1000;this.closedByUser=true}
 connect(url,name,room){this.close();this.settings={url,name,room};this.room=room;this.retryDelay=1000;this.closedByUser=false;this.open()}
 open(){if(this.closedByUser||!this.settings)return;let ws;try{ws=new WebSocket(this.settings.url)}catch{this.scheduleRetry();return}this.ws=ws;ws.onopen=()=>{this.retryDelay=1000;this.onStatus('CONNECTED · '+this.room);this.send({kind:'hello',name:this.settings.name,room:this.room})};ws.onmessage=e=>{try{this.onMessage(JSON.parse(e.data))}catch(error){console.error('Relay message error',error)}};ws.onerror=()=>this.onStatus('Relay error · retrying');ws.onclose=()=>{if(this.ws===ws)this.ws=null;if(!this.closedByUser){this.onStatus('Disconnected · reconnecting');this.scheduleRetry()}else this.onStatus('Disconnected')}}
 scheduleRetry(){if(this.closedByUser||this.retry)return;const delay=this.retryDelay;this.retryDelay=Math.min(15000,this.retryDelay*2);this.retry=setTimeout(()=>{this.retry=null;this.open()},delay)}
 send(message){if(this.ws?.readyState===WebSocket.OPEN)this.ws.send(JSON.stringify({...message,sender:this.id,room:this.room}))}
 close(){this.closedByUser=true;if(this.retry){clearTimeout(this.retry);this.retry=null}const ws=this.ws;this.ws=null;if(ws){ws.onclose=null;ws.close()}this.isHost=false;this.onStatus('Offline · local skirmish')}
}
