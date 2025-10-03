import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Folder, File, Terminal } from "lucide-react";
import { mockEdgeDevices, mockFileSystem, mockTerminalLog } from "@/lib/mockData";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";

const DeviceDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const device = mockEdgeDevices.find((d) => d.id === id);

  if (!device) {
    return <div className="p-6">Device not found</div>;
  }

  const renderFileTree = (node: any, level = 0) => {
    return (
      <div key={node.name} style={{ marginLeft: `${level * 20}px` }}>
        <div className="flex items-center gap-2 py-1 px-2 hover:bg-accent rounded cursor-pointer">
          {node.type === "folder" ? (
            <Folder className="h-4 w-4 text-primary" />
          ) : (
            <File className="h-4 w-4 text-muted-foreground" />
          )}
          <span className="text-sm">{node.name}</span>
        </div>
        {node.children?.map((child: any) => renderFileTree(child, level + 1))}
      </div>
    );
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate("/dashboard")}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-4">
            <h2 className="text-3xl font-bold">{device.name}</h2>
            <Badge variant={device.status === "online" ? "default" : "destructive"}>
              {device.status}
            </Badge>
          </div>
          <p className="text-muted-foreground">{device.type} • {device.ip}</p>
        </div>
      </div>

      {/* Two Panel Layout */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* File Browser */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Folder className="h-5 w-5 text-primary" />
            File Browser
          </h3>
          <ScrollArea className="h-[400px]">
            {renderFileTree(mockFileSystem)}
          </ScrollArea>
        </Card>

        {/* Terminal */}
        <Card className="p-6 bg-card">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Terminal className="h-5 w-5 text-primary" />
            Terminal
          </h3>
          <ScrollArea className="h-[400px]">
            <div className="font-mono text-sm bg-muted p-4 rounded">
              <pre className="text-muted-foreground whitespace-pre-wrap">
                {mockTerminalLog}
              </pre>
            </div>
          </ScrollArea>
        </Card>
      </div>

      {/* Device Health Metrics */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-6">Device Health Metrics</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">CPU Usage</span>
              <span className="text-2xl font-bold text-primary">{device.cpu}%</span>
            </div>
            <Progress value={device.cpu} className="h-2" />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">RAM Usage</span>
              <span className="text-2xl font-bold text-primary">{device.ram}%</span>
            </div>
            <Progress value={device.ram} className="h-2" />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Temperature</span>
              <span className="text-2xl font-bold text-primary">{device.temperature}°C</span>
            </div>
            <Progress value={(device.temperature / 100) * 100} className="h-2" />
          </div>
        </div>
      </Card>
    </div>
  );
};

export default DeviceDetail;
