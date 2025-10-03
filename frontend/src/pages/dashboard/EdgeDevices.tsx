import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LayoutGrid, List, Plus, Upload } from "lucide-react";
import { mockEdgeDevices } from "@/lib/mockData";
import DeviceCard from "@/components/dashboard/DeviceCard";
import DeviceList from "@/components/dashboard/DeviceList";
import DeploymentModal from "@/components/dashboard/DeploymentModal";

const EdgeDevices = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "online" | "offline">("all");
  const [isDeploymentModalOpen, setIsDeploymentModalOpen] = useState(false);

  const filteredDevices = mockEdgeDevices.filter((device) => {
    const matchesSearch = device.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         device.type.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === "all" || device.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Edge Devices</h2>
          <p className="text-muted-foreground">Monitor and manage your edge computing devices</p>
        </div>
        <Button onClick={() => setIsDeploymentModalOpen(true)}>
          <Upload className="mr-2 h-4 w-4" />
          Deploy Code
        </Button>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 flex-1">
          <Input
            placeholder="Search devices..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="max-w-sm"
          />
          <div className="flex items-center gap-2">
            <Button
              variant={filterStatus === "all" ? "default" : "outline"}
              onClick={() => setFilterStatus("all")}
              size="sm"
            >
              All
            </Button>
            <Button
              variant={filterStatus === "online" ? "default" : "outline"}
              onClick={() => setFilterStatus("online")}
              size="sm"
            >
              Online
            </Button>
            <Button
              variant={filterStatus === "offline" ? "default" : "outline"}
              onClick={() => setFilterStatus("offline")}
              size="sm"
            >
              Offline
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant={viewMode === "grid" ? "default" : "outline"}
            size="icon"
            onClick={() => setViewMode("grid")}
          >
            <LayoutGrid className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === "list" ? "default" : "outline"}
            size="icon"
            onClick={() => setViewMode("list")}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Devices Display */}
      {viewMode === "grid" ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDevices.map((device) => (
            <DeviceCard key={device.id} device={device} />
          ))}
        </div>
      ) : (
        <DeviceList devices={filteredDevices} />
      )}

      <DeploymentModal
        open={isDeploymentModalOpen}
        onOpenChange={setIsDeploymentModalOpen}
      />
    </div>
  );
};

export default EdgeDevices;
