const mongoose = require('mongoose');

const certificateSchema = new mongoose.Schema(
  {
    CertificateId: {
      type: String,
      required: true,
      trim: true
    },
    recipientName: {
      type: String,
      required: true,
      trim: true
    },
    CourceName: {
      type: String,
      required: true,
      trim: true
    },
    issuedate: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true,
      trim: true
    }
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform(doc, ret) {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        return ret;
      }
    }
  }
);

module.exports = mongoose.model('Certificate', certificateSchema);
