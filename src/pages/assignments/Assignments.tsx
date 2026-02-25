import React, { useEffect, useState } from 'react';
import { Users, GraduationCap, ArrowRight } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { trainersService } from '../../services/trainers';
import { traineesService } from '../../services/trainees';
import { Trainer, Trainee } from '../../types';
import toast from 'react-hot-toast';

export const Assignments: React.FC = () => {
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [trainees, setTrainees] = useState<Trainee[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [trainersRes, traineesRes] = await Promise.all([
        trainersService.getAll({ limit: 100 }),
        traineesService.getAll({ limit: 100 }),
      ]);
      setTrainers(trainersRes.data);
      setTrainees(traineesRes.data);
    } catch (error) {
      toast.error('Failed to load assignments');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  // Group trainees by trainer
  const traineesByTrainer = trainees.reduce((acc, trainee) => {
    const trainerId = typeof trainee.assignedTrainer === 'string'
      ? trainee.assignedTrainer
      : trainee.assignedTrainer?.id || trainee.assignedTrainer?._id || 'unassigned';
    if (!acc[trainerId]) {
      acc[trainerId] = [];
    }
    acc[trainerId].push(trainee);
    return acc;
  }, {} as Record<string, Trainee[]>);

  const unassignedTrainees = traineesByTrainer['unassigned'] || [];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Assignments</h1>
        <p className="text-gray-600 mt-1">Manage trainee-trainer assignments</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-primary-50/30 to-white border-primary/20">
          <div className="flex items-center gap-4">
            <div className="bg-primary/10 p-3 rounded-lg">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Active Trainers</p>
              <p className="text-2xl font-bold text-gray-900">
                {trainers.filter((t) => t.status === 'active').length}
              </p>
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-white border-blue-200">
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <GraduationCap className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Trainees</p>
              <p className="text-2xl font-bold text-gray-900">{trainees.length}</p>
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-amber-50 to-white border-amber-200">
          <div className="flex items-center gap-4">
            <div className="bg-amber-100 p-3 rounded-lg">
              <ArrowRight className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Unassigned</p>
              <p className="text-2xl font-bold text-gray-900">{unassignedTrainees.length}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Unassigned Trainees */}
      {unassignedTrainees.length > 0 && (
        <Card className="bg-amber-50/30 border-amber-200">
          <div className="flex items-start gap-3 mb-4">
            <div className="bg-amber-100 p-2 rounded-lg">
              <ArrowRight className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Unassigned Trainees</h3>
              <p className="text-sm text-gray-600 mt-1">
                These trainees need to be assigned to a trainer
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {unassignedTrainees.map((trainee) => (
              <div
                key={trainee.id || trainee._id}
                className="bg-white p-3 rounded-lg border border-gray-200 text-sm"
              >
                <p className="font-medium text-gray-900">{trainee.name}</p>
                <p className="text-xs text-gray-500 mt-1">{trainee.sport}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Trainer Cards with Assigned Trainees */}
      <div>
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Trainer Assignments</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {trainers
            .filter((trainer) => trainer.status === 'active')
            .map((trainer) => {
              const trainerId = trainer.id || trainer._id || 'unassigned';
              const assignedTrainees = traineesByTrainer[trainerId] || [];
              return (
                <TrainerCard
                  key={trainer.id || trainer._id}
                  trainer={trainer}
                  assignedTrainees={assignedTrainees}
                />
              );
            })}
        </div>
      </div>

      {/* Inactive Trainers */}
      {trainers.filter((t) => t.status === 'inactive').length > 0 && (
        <Card className="bg-gray-50">
          <h3 className="font-semibold text-gray-800 mb-3">Inactive Trainers</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {trainers
              .filter((t) => t.status === 'inactive')
              .map((trainer) => (
                <div
                  key={trainer.id || trainer._id}
                  className="bg-white p-3 rounded-lg border border-gray-200 text-sm"
                >
                  <p className="font-medium text-gray-500">{trainer.name}</p>
                  <Badge variant="secondary" size="sm" className="mt-2">
                    Inactive
                  </Badge>
                </div>
              ))}
          </div>
        </Card>
      )}
    </div>
  );
};

const TrainerCard: React.FC<{ trainer: Trainer; assignedTrainees: Trainee[] }> = ({
  trainer,
  assignedTrainees,
}) => {
  const trainerSpecs = trainer.specializations ?? trainer.specialization;
  return (
    <Card className="hover:shadow-md transition-shadow">
      {/* Trainer Header */}
      <div className="flex items-start justify-between mb-4 pb-4 border-b border-gray-200">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
            <Users className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{trainer.name}</h3>
            <p className="text-sm text-gray-600 mt-1">{trainer.email}</p>
            <div className="flex flex-wrap gap-1 mt-2">
              {trainerSpecs?.map((spec, idx) => (
                <Badge key={idx} variant="secondary" size="sm">
                  {spec}
                </Badge>
              ))}
            </div>
          </div>
        </div>
        <Badge variant="success" size="sm">
          {assignedTrainees.length} trainees
        </Badge>
      </div>

      {/* Assigned Trainees */}
      {assignedTrainees.length > 0 ? (
        <div className="space-y-2">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
            Assigned Trainees
          </p>
          <div className="grid grid-cols-1 gap-2">
            {assignedTrainees.map((trainee) => (
              <div
                key={trainee.id || trainee._id}
                className="flex items-center justify-between p-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">{trainee.name}</p>
                    <p className="text-xs text-gray-500">{trainee.sport}</p>
                  </div>
                </div>
                <Badge
                  variant={trainee.status === 'active' ? 'success' : 'secondary'}
                  size="sm"
                >
                  {trainee.status}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-8">
          <GraduationCap className="w-12 h-12 text-gray-300 mx-auto mb-2" />
          <p className="text-sm text-gray-500">No trainees assigned</p>
        </div>
      )}
    </Card>
  );
};
