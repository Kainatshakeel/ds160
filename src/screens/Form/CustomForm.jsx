// // src/components/Form.js
// import React from 'react';
// import { Form, Input, Select, Button, DatePicker } from 'antd';
// import '../../../style/home/Form.scss';

// const { Option } = Select;

// const CustomForm = () => {
//   return (
//     <div className="form-container">
//       <h2>Personal Information 1</h2>
//       <Form layout="vertical">
//       <div style={{display:"flex"}}>

//         <Form.Item
//           label="Sur Name in passport"
//           name="surname"
//           rules={[{ required: true, message: 'Surname is required' }]}
//         >
//           <Input />
//         </Form.Item>

//         <Form.Item
//           label="Given Names in passport"
//           name="givenNames"
//           rules={[{ required: true, message: 'Given Names are required' }]}
//         >
//           <Input />
//         </Form.Item>
//       </div>

//         <Form.Item
//           label="FullName in Native Alphabet"
//           name="fullNameNative"
//           rules={[{ required: true, message: 'Full Name in Native Alphabet is required' }]}
//         >
//           <Input />
//         </Form.Item>

//         <Form.Item
//           label="Have you ever used other names (i.e., maiden, religious, professional, alias, etc.)?"
//           name="otherNames"
//           rules={[{ required: true, message: 'This field is required' }]}
//         >
//           <Input />
//         </Form.Item>

//         <Form.Item
//           label="Do you have a telecode that represents your name?"
//           name="telecode"
//         >
//           <Input />
//         </Form.Item>

//         <Form.Item
//           label="Your Sex"
//           name="sex"
//           rules={[{ required: true, message: 'Sex is required' }]}
//         >
//           <Select placeholder="Select your sex">
//             <Option value="male">Male</Option>
//             <Option value="female">Female</Option>
//           </Select>
//         </Form.Item>

//         <Form.Item
//           label="Your Marital Status"
//           name="maritalStatus"
//           rules={[{ required: true, message: 'Marital Status is required' }]}
//         >
//           <Select placeholder="Select your marital status">
//             <Option value="married">Married</Option>
//             <Option value="commonLawMarriage">Common Law Marriage</Option>
//             <Option value="civilUnion">Civil Union/Domestic Partnership</Option>
//             <Option value="single">Single</Option>
//             <Option value="widowed">Widowed</Option>
//             <Option value="divorced">Divorced</Option>
//             <Option value="legallySeparated">Legally Separated</Option>
//             <Option value="other">Other</Option>
//           </Select>
//         </Form.Item>

//         <Form.Item
//           label="Date of Birth"
//           name="dob"
//           rules={[{ required: true, message: 'Date of Birth is required' }]}
//           className="half-width"
//         >
//           <DatePicker style={{ width: '100%' }} />
//         </Form.Item>

//         <Form.Item
//           label="Place of Birth"
//           name="placeOfBirth"
//           className="half-width"
//         >
//           <Input />
//         </Form.Item>

//         <Form.Item
//           label="City"
//           name="city"
//           rules={[{ required: true, message: 'City is required' }]}
//           className="half-width"
//         >
//           <Input />
//         </Form.Item>

//         <Form.Item
//           label="State/Province"
//           name="stateProvince"
//           className="half-width"
//         >
//           <Input />
//         </Form.Item>

//         <Form.Item
//           label="Country/Region"
//           name="countryRegion"
//           rules={[{ required: true, message: 'Country/Region is required' }]}
//         >
//           <Select placeholder="Select your country/region">
//             <Option value="usa">United States</Option>
//             <Option value="canada">Canada</Option>
//             <Option value="uk">United Kingdom</Option>
//             <Option value="australia">Australia</Option>
//             {/* Add more options as needed */}
//           </Select>
//         </Form.Item>

//         <Form.Item>
//           <Button type="primary" htmlType="submit">
//             Submit
//           </Button>
//         </Form.Item>
//       </Form>
//     </div>
//   );
// };

// export default CustomForm;
