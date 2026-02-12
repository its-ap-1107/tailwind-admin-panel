const { readUsers, writeUsers } = require('../utils/userUtils');

const getUsers = (req, res) => {
    const users = readUsers();
    res.json(users);
};

const getUserById = (req, res) => {
    const users = readUsers();
    const user = users.find(u => u.id === parseInt(req.params.id));
    
    if (!user){
         return res.status(404).json({ message: 'User not found' });
    }
    
    res.json(user);
}




const createUser = (req, res) => {
  try {
    const users = readUsers();

    const newUser = {
      ...req.body
      // id: Date.now()
    };

    users.push(newUser);
    writeUsers(users);

    res.status(201).json(newUser);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
};




const updateUser = (req, res) => {
  try {
    const users = readUsers();
    const userId = parseInt(req.params.id); 
    const { id, ...updateData } = req.body;
    const userIndex = users.findIndex(u => u.id === userId);

    if (userIndex === -1) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    users[userIndex] = { ...users[userIndex], ...updateData };
    writeUsers(users); 
    res.status(200).json(users[userIndex]);

  } catch (error) {
    
    console.error('Error updating user:', error);
    res.status(500).json({ message: 'Internal server error' });

  }
};

const deleteUser = (req, res) => {

    try{
        let users = readUsers();
        const index = users.findIndex(u => u.id === parseInt(req.params.id));
       
        if (index === -1){
            return res.status(404).json({ message: 'User not found' });  
        } 
        
        const deleted = users.splice(index, 1);
        writeUsers(users);
        res.json({ message: 'User deleted', user: deleted[0] });
        


    }catch(error){
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
};




module.exports = { getUsers, getUserById, createUser , updateUser , deleteUser };