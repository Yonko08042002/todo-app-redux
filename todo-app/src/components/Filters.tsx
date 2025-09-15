import {
  Col,
  Row,
  Input,
  Typography,
  Radio,
  Select,
  Tag,
  type RadioChangeEvent,
} from "antd";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { filltersSlice } from "../redux/slices/FillterSlice";

const { Search } = Input;

export default function Filters() {
  const [searchText, setSearchText] = useState("");
  const [status, setStatus] = useState("All");
  const [fillterpriority, setFillterPriority] = useState<string[]>([]);
  const dispatch = useDispatch();
  const handleSearchText = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(e.target.value);
    dispatch(filltersSlice.actions.searchFilter(e.target.value));
  };

  const handleStatus = (e: RadioChangeEvent) => {
    console.log(e.target.value);
    setStatus(e.target.value);
    dispatch(filltersSlice.actions.statusFilter(e.target.value));
  };

  const handleFillterPriority = (value: string[]) => {
    console.log(value);
    setFillterPriority(value);
    dispatch(filltersSlice.actions.priorityFilter(value));
  };

  return (
    <Row justify="center">
      <Col span={24}>
        <Typography.Paragraph
          style={{ fontWeight: "bold", marginBottom: 3, marginTop: 10 }}
        >
          Search
        </Typography.Paragraph>
        <Search
          placeholder="input search text"
          value={searchText}
          onChange={handleSearchText}
        />
      </Col>
      <Col sm={24}>
        <Typography.Paragraph
          style={{ fontWeight: "bold", marginBottom: 3, marginTop: 10 }}
        >
          Filter By Status
        </Typography.Paragraph>
        <Radio.Group value={status} onChange={handleStatus}>
          <Radio value="All">All</Radio>
          <Radio value="Completed">Completed</Radio>
          <Radio value="Todo">To do</Radio>
        </Radio.Group>
      </Col>
      <Col sm={24}>
        <Typography.Paragraph
          style={{ fontWeight: "bold", marginBottom: 3, marginTop: 10 }}
        >
          Filter By Priority
        </Typography.Paragraph>
        <Select
          mode="multiple"
          allowClear
          placeholder="Please select"
          style={{ width: "100%" }}
          value={fillterpriority}
          onChange={handleFillterPriority}
        >
          <Select.Option value="High" label="High">
            <Tag color="red">High</Tag>
          </Select.Option>
          <Select.Option value="Medium" label="Medium">
            <Tag color="blue">Medium</Tag>
          </Select.Option>
          <Select.Option value="Low" label="Low">
            <Tag color="gray">Low</Tag>
          </Select.Option>
        </Select>
      </Col>
    </Row>
  );
}
