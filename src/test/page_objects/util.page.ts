import * as glob from 'glob';
import * as path from 'path';
import * as _ from 'lodash';

const getSelectors = () => {
    const select = glob.sync(path.join(__dirname, '/*.page.ts')).map((elem) => {
        return require(elem).selectors;
    });

    return _.reduce(select, (result, value) => {
        return _.merge(result, value);
    }, {});
};

export const allSelectors: any = getSelectors();