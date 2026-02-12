const express = require('express');

const router = express.Router();

const { createUser , updateUser ,deleteUser, getUserById, getUsers } = require('../controllers/userController');

const logger = require('../middlewares/logger');



router.use(logger); 

router.get('/', getUsers);  


router.get('/:id', getUserById);


router.post('/', createUser);


router.put('/:id', updateUser);


// router.patch('/:id', (req, res) => {
//   let users = readUsers();
//   const index = users.findIndex(u => u.id === parseInt(req.params.id));
//   if (index === -1) return res.status(404).json({ message: 'User not found' });

//   users[index] = { ...users[index], ...req.body };
//   writeUsers(users);
//   res.json(users[index]);
// });


router.delete('/:id', deleteUser);

module.exports = router;
