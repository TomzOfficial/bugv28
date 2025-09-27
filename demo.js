// /bugs/demo.js
export default {
  name: "Demo Bug",
  run: async (sock, ctx, log) => {
    const { sender, target, payload } = ctx;
    log(`Start Demo Bug by ${sender} -> ${target}`);
    await sock.sendMessage((target.includes('@') ? target : target + '@s.whatsapp.net'), { text: `Demo Bug dijalankan oleh ${sender}. payload: ${JSON.stringify(payload||{})}` });
    log('Pesan terkirim');
  }
};
