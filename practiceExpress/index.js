import express from 'express'

const app = express();

app.use(express.json());



const port = 3000;

app.use(express.json())

let teaData=[];
let nextId= 1;



app.post('/teas',(req,res)=>{
    const { name, price}= req.body;
    const newTea = {id:nextId++, name, price};
    teaData.push(newTea);
    res.status(201).send(newTea)

})
app.get('/teas', (req, res) => {
    res.status(200).send(teaData);
});


app.get('/teas/:id',(req,res)=>{

    const tea= teaData.find(t=>t.id === parseInt(req.params.id))
    if(!tea){
        return res.status(404).send('tea not found')
    }
    res.status(200).send(tea)
})
app.put('/teas/:id', (req, res) => {
    const tea = teaData.find(t => t.id === parseInt(req.params.id));
    if (!tea) {
        return res.status(404).send('tea not found');
    }
    if (!req.body || typeof req.body.name === 'undefined' || typeof req.body.price === 'undefined') {
        return res.status(400).send('name and price are required');
    }
    const { name, price } = req.body;
    tea.name = name;
    tea.price = price;
    res.status(200).send(tea);
});


app.delete('/teas/:id',(req,res)=>{

    const index= teaData.findIndex(t=>t.id === parseInt(req.params.id))
    if(index ===-1){
        return res.status(404).send('tea not found')
    }
    teaData.splice(index,1)
    return res.status(200).send("deleted")
})




app.listen(port,()=>{
    console.log(`server is running on ${port}`)
})
 