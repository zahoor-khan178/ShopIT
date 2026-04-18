

class apiFilter {

    constructor(query, querystr) {
        this.query = query,
            this.querystr = querystr
    }

    search() {

        const keyword = this.querystr.keyword ? {
            name: {

                $regex: this.querystr.keyword,
                $options: "i",
            }
        } : {}

        this.query = this.query.find({ ...keyword });
        return this

    }

    filters() {


        const querycopy = { ...this.querystr };
        const fieldstoremove = ["keyword","page"];
        fieldstoremove.forEach((el) => delete querycopy[el]);
        let querystr = JSON.stringify(querycopy);
        querystr = querystr.replace(/\b(gt|gte|lt|lte)\b/g, (match) => `$${match}`);
        this.query = this.query.find(JSON.parse(querystr));
        return this;
}

pagination(resperpage)
{

    const currentpage=Number(this.querystr.page)||1 ;
    const skip=resperpage*(currentpage-1);
    this.query=this.query.limit(resperpage).skip(skip);
    return this;
}


}

export default apiFilter