const axios = require("axios");

axios.get('https://jsonplaceholder.typicode.com/users/1')
.then((response) => {
    console.log({data : response.data});
});

const fetchApi = async () => {
    try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/users/1');
        console.log({data : response.data});
    } catch (error) {
        console.log({error});
    }
};

fetchApi();