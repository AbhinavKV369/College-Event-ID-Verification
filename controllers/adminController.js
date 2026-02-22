const Admin = require('../models/Admin');
const Registration = require('../models/Registration');
const Event = require('../models/Event');


const getLoginPage = (req, res) => {
  if (req.session.admin) {
    return res.redirect('/admin/dashboard');
  }
  res.render('admin/login', { title: 'Admin Login' });
};

const postLogin = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      req.flash('error_msg', 'Please enter username and password.');
      return res.redirect('/admin/login');
    }

    const admin = await Admin.findOne({ username: username.trim() });

    if (!admin) {
      req.flash('error_msg', 'Invalid username or password.');
      return res.redirect('/admin/login');
    }

    const isMatch = await admin.matchPassword(password);

    if (!isMatch) {
      req.flash('error_msg', 'Invalid username or password.');
      return res.redirect('/admin/login');
    }
    req.session.admin = { id: admin._id, username: admin.username };
    req.flash('success_msg', `Welcome back, ${admin.username}!`);
    res.redirect('/admin/dashboard');

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).send('Server Error');
  }
};

const getDashboard = async (req, res) => {
  try {
    const registrations = await Registration.find()
      .populate('event', 'title date')
      .sort({ createdAt: -1 });

    const totalRegistrations = registrations.length;
    const verifiedCount = registrations.filter(r => r.status === 'Verified').length;
    const rejectedCount = registrations.filter(r => r.status === 'Rejected').length;

    const events = await Event.find();

    res.render('admin/dashboard', {
      title: 'Admin Dashboard',
      registrations,
      totalRegistrations,
      verifiedCount,
      rejectedCount,
      events
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).send('Server Error');
  }
};

const postLogout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error('Logout error:', err);
      return res.redirect('/admin/dashboard');
    }
    res.redirect('/admin/login');
  });
};

module.exports = { getLoginPage, postLogin, getDashboard, postLogout };