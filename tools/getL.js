const fs=require('fs'),vm=require('vm');const t=fs.readFileSync(process.argv[2],'utf8');const i=t.indexOf('window.L=');const j=t.indexOf('</script>',i);
const ctx={window:{}};vm.runInNewContext(t.slice(i,j),ctx);console.log(JSON.stringify(ctx.window.L));
