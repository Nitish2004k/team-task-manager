const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Project name is required'],
    trim: true,
    minlength: [2, 'Project name must be at least 2 characters']
  },
  description: {
    type: String,
    trim: true,
    default: ''
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  members: [
    {
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
      },
      role: {
        type: String,
        enum: ['Admin', 'Member'],
        default: 'Member'
      }
    }
  ],
  status: {
    type: String,
    enum: ['active', 'completed', 'archived'],
    default: 'active'
  },
  deadline: {
    type: Date
  }
}, { timestamps: true });

// Ensure owner is always an Admin member
projectSchema.pre('save', function (next) {
  if (this.isNew) {
    const ownerAlreadyMember = this.members.some(
      m => m.user.toString() === this.owner.toString()
    );
    if (!ownerAlreadyMember) {
      this.members.push({ user: this.owner, role: 'Admin' });
    }
  }
  next();
});

module.exports = mongoose.model('Project', projectSchema);
