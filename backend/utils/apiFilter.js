class apiFilter {

    constructor(query, querystr) {
        this.query = query;
        this.querystr = querystr;
    }

    search() {
        const keyword = this.querystr.keyword
            ? {
                name: {
                    $regex: this.querystr.keyword,
                    $options: "i",
                },
            }
            : {};

        this.query = this.query.find({ ...keyword });
        return this;
    }

    filters() {
        const querycopy = { ...this.querystr };

        const fieldstoremove = ["keyword", "page"];
        fieldstoremove.forEach((el) => delete querycopy[el]);

        let parsedQuery = {};



        //  FIX PRICE FILTER (THIS IS THE MAIN FIX)
        if (this.querystr.min || this.querystr.max) {
            parsedQuery.price = {
                ...(this.querystr.min && { $gte: Number(this.querystr.min) }),
                ...(this.querystr.max && { $lte: Number(this.querystr.max) }),
            };
        }


        //  CATEGORY (THIS IS WHAT YOU MISSED)
        if (this.querystr.category) {
            parsedQuery.category = this.querystr.category;
        }

        //  FIX RATINGS (IMPORTANT)

        if (this.querystr.ratings) {
            parsedQuery.ratings = {
                $gte: Number(this.querystr.ratings),
            };
        }

        this.query = this.query.find(parsedQuery);

        return this;
    }

    pagination(resperpage) {
        const currentpage = Number(this.querystr.page) || 1;
        const skip = resperpage * (currentpage - 1);

        this.query = this.query.limit(resperpage).skip(skip);
        return this;
    }
}

export default apiFilter;