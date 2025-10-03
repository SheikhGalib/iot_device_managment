import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Cpu, HardDrive, Thermometer, ChevronRight } from "lucide-react";
import { EdgeDevice } from "@/lib/mockData";
import { useNavigate } from "react-router-dom";

interface DeviceCardProps {
  device: EdgeDevice;
}

const DeviceCard = ({ device }: DeviceCardProps) => {
  const navigate = useNavigate();

  return (
    <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate(`/dashboard/device/${device.id}`)}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold mb-1">{device.name}</h3>
          <p className="text-sm text-muted-foreground">{device.type}</p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <Badge variant={device.status === "online" ? "default" : "destructive"}>
            {device.status}
          </Badge>
          <Badge
            variant={
              device.deploymentStatus === "running"
                ? "default"
                : device.deploymentStatus === "error"
                ? "destructive"
                : "secondary"
            }
          >
            {device.deploymentStatus}
          </Badge>
        </div>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <Cpu className="h-4 w-4 text-primary" />
              <span>CPU</span>
            </div>
            <span className="font-medium">{device.cpu}%</span>
          </div>
          <Progress value={device.cpu} />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <HardDrive className="h-4 w-4 text-primary" />
              <span>RAM</span>
            </div>
            <span className="font-medium">{device.ram}%</span>
          </div>
          <Progress value={device.ram} />
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <Thermometer className="h-4 w-4 text-primary" />
            <span>Temperature</span>
          </div>
          <span className="font-medium">{device.temperature}°C</span>
        </div>
      </div>

      <Button variant="outline" className="w-full mt-4">
        View Details
        <ChevronRight className="ml-2 h-4 w-4" />
      </Button>
    </Card>
  );
};

export default DeviceCard;
