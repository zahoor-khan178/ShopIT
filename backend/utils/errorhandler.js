
class Errorhandler extends Error{

    constructor(message,statuscode){

        super(message);
        this.statuscode=statuscode;

        //optional
        Error.captureStackTrace(this, this.constructor);
    }
};

export default Errorhandler