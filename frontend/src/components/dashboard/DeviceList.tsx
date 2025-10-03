import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EdgeDevice } from "@/lib/mockData";
import { useNavigate } from "react-router-dom";

interface DeviceListProps {
  devices: EdgeDevice[];
}

const DeviceList = ({ devices }: DeviceListProps) => {
  const navigate = useNavigate();

  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Device Name</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>CPU</TableHead>
            <TableHead>RAM</TableHead>
            <TableHead>Temperature</TableHead>
            <TableHead>Deployment</TableHead>
            <TableHead>IP Address</TableHead>
            <TableHead></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {devices.map((device) => (
            <TableRow key={device.id} className="cursor-pointer hover:bg-muted/50" onClick={() => navigate(`/dashboard/device/${device.id}`)}>
              <TableCell className="font-medium">{device.name}</TableCell>
              <TableCell>{device.type}</TableCell>
              <TableCell>
                <Badge variant={device.status === "online" ? "default" : "destructive"}>
                  {device.status}
                </Badge>
              </TableCell>
              <TableCell>{device.cpu}%</TableCell>
              <TableCell>{device.ram}%</TableCell>
              <TableCell>{device.temperature}°C</TableCell>
              <TableCell>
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
              </TableCell>
              <TableCell className="text-muted-foreground">{device.ip}</TableCell>
              <TableCell>
                <Button variant="ghost" size="sm">
                  Details
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default DeviceList;
