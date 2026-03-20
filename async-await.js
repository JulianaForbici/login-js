const axios require('axios');

const loginUser = (email, password) => {
    return new Promise((resolve, reject) => {
        const error = false;

        if(error){
            reject(new Error('Login failed'));
        }
        console.log('User logged in');
        resolve({ email });
    });
};

loginUser('juliana@example.com', 'password123')
.then((user) =>  getUserVideos(user.email))
.then((videos) => getVideoDetails(videos[0]))
.catch((error) => console.log({error}));

const getUserVideos = (email) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('getUserVideos')
            resolve(['video1', 'video2', 'video3']);
        }, 2000);
    });
};

const getVideoDetails = (video) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('getVideoDetails')
            resolve({ title: 'Video Title' });
        }, 2500);
    });
};

// promisse.all

const yt = new Promise(resolve => {
    setTimeout(() => {
        resolve('YouTube Video');
    }, 2000);
})

const fb = new Promise(resolve => {
    setTimeout(() => {
        resolve('Facebook Video');
    }, 3000);
})

Promise.all([yt, fb])
.then((result) => {
    console.log({result});
});

const displayUser = async () => {
   try{
 const user = await loginUser('juliana@example.com', 'password123');
    const videos = await getUserVideos(user.email);
    const videoDetails = await getVideoDetails(videos[0]);
    console.log({videoDetails});
   } catch (error) {
    console.log({error});
   }
};

displayUser();

axios.get('https://jsonplaceholder.typicode.com/users/1')
.then((response) => {
    console.log({data : response.data});
});