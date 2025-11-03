import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { Users, CheckCircle, Clock, TrendingUp } from "lucide-react";

export default function AdminPage() {
  const { data: analytics, isLoading } = useQuery<{
    totalSessions: number;
    completedSessions: number;
    completionRate: number;
    avgTimePerSession: number;
    dropoffByStep: Array<{ step: number; count: number; percentage: number }>;
    totalResponses: number;
  }>({
    queryKey: ["/api/analytics/overview"],
  });

  const { data: sessions } = useQuery<any[]>({
    queryKey: ["/api/sessions"],
  });

  const { data: responses } = useQuery<any[]>({
    queryKey: ["/api/responses"],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-xl">Carregando dados...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-[#FFD700]">Painel Administrativo</h1>
          <Button
            variant="outline"
            onClick={() => window.location.href = '/'}
            data-testid="button-back-home"
            className="border-gray-700 text-white hover:bg-gray-800"
          >
            Voltar ao Quiz
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-gray-900 border-gray-800 p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Total de Sessões</p>
                <p className="text-2xl font-bold text-white" data-testid="text-total-sessions">
                  {analytics?.totalSessions || 0}
                </p>
              </div>
            </div>
          </Card>

          <Card className="bg-gray-900 border-gray-800 p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Sessões Completas</p>
                <p className="text-2xl font-bold text-white" data-testid="text-completed-sessions">
                  {analytics?.completedSessions || 0}
                </p>
              </div>
            </div>
          </Card>

          <Card className="bg-gray-900 border-gray-800 p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-[#FFD700]/20 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-[#FFD700]" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Taxa de Conclusão</p>
                <p className="text-2xl font-bold text-white" data-testid="text-completion-rate">
                  {analytics?.completionRate?.toFixed(1) || 0}%
                </p>
              </div>
            </div>
          </Card>

          <Card className="bg-gray-900 border-gray-800 p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <Clock className="w-6 h-6 text-purple-500" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Tempo Médio</p>
                <p className="text-2xl font-bold text-white" data-testid="text-avg-time">
                  {analytics?.avgTimePerSession?.toFixed(0) || 0}s
                </p>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-gray-900 border-gray-800 p-6">
            <h3 className="text-xl font-semibold mb-6 text-[#FFD700]">Funil de Conversão</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analytics?.dropoffByStep || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis 
                  dataKey="step" 
                  stroke="#999"
                  label={{ value: 'Etapa', position: 'insideBottom', offset: -5, fill: '#999' }}
                />
                <YAxis stroke="#999" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }}
                  labelStyle={{ color: '#FFD700' }}
                />
                <Bar dataKey="count" fill="#FFD700" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card className="bg-gray-900 border-gray-800 p-6">
            <h3 className="text-xl font-semibold mb-6 text-[#FFD700]">Progresso por Etapa (%)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={analytics?.dropoffByStep || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis 
                  dataKey="step" 
                  stroke="#999"
                  label={{ value: 'Etapa', position: 'insideBottom', offset: -5, fill: '#999' }}
                />
                <YAxis stroke="#999" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }}
                  labelStyle={{ color: '#FFD700' }}
                />
                <Line type="monotone" dataKey="percentage" stroke="#FFD700" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </div>

        <Card className="bg-gray-900 border-gray-800 p-6">
          <h3 className="text-xl font-semibold mb-6 text-[#FFD700]">Últimas Sessões</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="text-left py-3 px-4 text-gray-400 font-medium">ID</th>
                  <th className="text-left py-3 px-4 text-gray-400 font-medium">Iniciada</th>
                  <th className="text-left py-3 px-4 text-gray-400 font-medium">Status</th>
                  <th className="text-left py-3 px-4 text-gray-400 font-medium">Etapa Atual</th>
                </tr>
              </thead>
              <tbody>
                {sessions?.slice(0, 10).map((session: any) => (
                  <tr key={session.id} className="border-b border-gray-800" data-testid={`row-session-${session.id}`}>
                    <td className="py-3 px-4 text-sm text-gray-300">{session.id.slice(0, 8)}...</td>
                    <td className="py-3 px-4 text-sm text-gray-300">
                      {new Date(session.startedAt).toLocaleString('pt-BR')}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded text-xs ${
                        session.completedAt 
                          ? 'bg-green-500/20 text-green-500' 
                          : 'bg-yellow-500/20 text-yellow-500'
                      }`}>
                        {session.completedAt ? 'Completa' : 'Em andamento'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-300">{session.currentStep}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
