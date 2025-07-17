
class Log {

    debug(message: any, args : unknown| null = null) {
      this.checkEnvirowment(message, args);
    }

    warn(message: any, args : unknown| null = null) {
      this.checkEnvirowment(message, args);
    }

    error(message: any, args : unknown| null = null) {
      this.checkEnvirowment(message, args);
    }

    info(message: any, args : unknown| null = null) {
      this.checkEnvirowment(message, args);
    }

    checkEnvirowment(message : any, args : unknown| null = null){
      if(process.env.NODE_ENV !== 'production' && process.env.NODE_ENV !== 'github'){
        console.log(message)
        console.log(args)
      }
    }
  }

export = new Log();
