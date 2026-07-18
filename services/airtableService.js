const airtable = require("../config/airtable");
const TABLE = process.env.TABLE_NAME;

async function getAllCustomers() {
    const { data } = await airtable.get(`/${TABLE}`);
    return data.records;
}

async function getCustomerByName(name) {
    const { data } = await airtable.get(`/${TABLE}`, {
        params: {
            filterByFormula: `{Name}="${name}"`,
        },
    });

    return data.records;
}

async function createCustomer(customer) {
    const { data } = await airtable.post(`/${TABLE}`, {
        fields: customer,
    });

    return data;
}

async function updateCustomer(id, customer) {
    const { data } = await airtable.patch(`/${TABLE}/${id}`, {
        fields: customer,
    });

    return data;
}

module.exports = {
    getAllCustomers,
    getCustomerByName,
    createCustomer,
    updateCustomer,
};