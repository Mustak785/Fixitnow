const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    technician: { type: mongoose.Schema.Types.ObjectId, ref: 'Technician', required: true },
    booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking', required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, trim: true },
  },
  { timestamps: true }
);

// Prevent duplicate reviews for same booking
reviewSchema.index({ booking: 1 }, { unique: true });

// Static method to recalculate technician's average rating
reviewSchema.statics.calcAverageRating = async function (technicianId) {
  const stats = await this.aggregate([
    { $match: { technician: technicianId } },
    { $group: { _id: '$technician', avgRating: { $avg: '$rating' }, count: { $sum: 1 } } },
  ]);
  const Technician = require('./Technician');
  if (stats.length > 0) {
    await Technician.findByIdAndUpdate(technicianId, {
      averageRating: Math.round(stats[0].avgRating * 10) / 10,
      totalReviews: stats[0].count,
    });
  } else {
    await Technician.findByIdAndUpdate(technicianId, { averageRating: 0, totalReviews: 0 });
  }
};

reviewSchema.post('save', function () {
  this.constructor.calcAverageRating(this.technician);
});

module.exports = mongoose.model('Review', reviewSchema);
