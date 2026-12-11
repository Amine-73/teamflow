import mongoose from "mongoose";
import Task from "../models/Task.js";



export const getTasks = async (req, res, next) => {
    try {
        const owner = req.user.id;

        if (!owner) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
        }

        const page = Math.max(1, parseInt(req.query.page, 10) || 1);
        const limit = Math.min(
            100,
            Math.max(1, parseInt(req.query.limit, 10) || 10)
        );

        const { search, status, priority } = req.query;

        // Build the database query
        const filter = { owner };

        const allowedStatuses = ["done", "in-progress", "to-do"];
        const allowedPriorities = ["high", "medium", "low"];

        if (status && status !== "all") {
            if (!allowedStatuses.includes(status)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid status filter"
                });
            }

            filter.status = status;
        }

        if (priority && priority !== "all") {
            if (!allowedPriorities.includes(priority)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid priority filter"
                });
            }

            filter.priority = priority;
        }

        if (search && search.trim()) {
            const escapedSearch = search.trim().replace(
                /[.*+?^${}()|[\]\\]/g,
                "\\$&"
            );

            filter.title = {
                $regex: escapedSearch,
                $options: "i"
            };
        }

        const skip = (page - 1) * limit;

        const [tasks, totalTasks, statistics, recentTasks] = await Promise.all([
            Task.find(filter)
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit),

            Task.countDocuments(filter),

            Task.aggregate([
                {
                    $match: {
                        owner: new mongoose.Types.ObjectId(owner)
                    }
                },
                {
                    $facet: {
                        status: [
                            {
                                $group: {
                                    _id: "$status",
                                    count: { $sum: 1 }
                                }
                            }
                        ],
                        priority: [
                            {
                                $group: {
                                    _id: "$priority",
                                    count: { $sum: 1 }
                                }
                            }
                        ]
                    }
                }
            ]),

            Task.find({ owner })
                .sort({ createdAt: -1 })
                .limit(4)
        ]);


        const statusCounts = Object.fromEntries(
            statistics[0].status.map(item => [item._id, item.count])
        );

        const priorityCounts = Object.fromEntries(
            statistics[0].priority.map(item => [item._id, item.count])
        );

        const dashboardStats = {
            totalTasks: Object.values(statusCounts).reduce(
                (total, count) => total + count, 0
            ),
            todoTasks: statusCounts["to-do"] || 0,
            inprogressTasks: statusCounts["in-progress"] || 0,
            completedTasks: statusCounts.done || 0,
            highPriorityTasks: priorityCounts.high || 0,
            mediumPriorityTasks: priorityCounts.medium || 0,
            lowPriorityTasks: priorityCounts.low || 0
        };

        const totalPages = Math.ceil(totalTasks / limit);

        res.status(200).json({
            success: true,
            message: "Tasks retrieved successfully",
            data: tasks,
            pagination: {
                currentPage: page,
                totalPages,
                totalTasks,
                limit,
                hasNextPage: page < totalPages,
                hasPrevPage: page > 1
            },
            statistics: dashboardStats,
            recentTasks
        });

    } catch (error) {
        next(error);
    }
};





export const createNewTask=async (req,res,next)=>{
    try {
        const {title,description,status,priority,dueDate}=req.body;
        const owner=req.user.id
        if(!owner){
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
        }
        const newTask=new Task({
            owner,
            title,
            description,
            status,
            priority,
            dueDate
        });
        
        await newTask.save()
        res.status(201).json({"success": true,"message": "Task created successfully","data": newTask});
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({ success:false,message: error.message });
        }
        next(error)
        }
}

export const getTaskById=async(req,res,next)=>{
    try {
        const {id}=req.params;
        const owner=req.user.id
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({success:false,message:"Invalid task ID "})
        }
        const task=await Task.findOne({_id:id,owner:owner});
        if(!task){
            return res.status(404).json({success:false,message:"Task not found"});
        }
        res.status(200).json({"success": true,"message": "Task retrieved successfully","data":task})
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({ success:false,message: error.message });
        }

        next(error)
    }
}


// ---------------------------------------------------------------

export const updateTaskById=async (req,res,next)=>{
    try{
        const {title,description,status,priority,dueDate}=req.body;
        const {id}=req.params;
        const updateData={};
        const owner=req.user.id;
        if(title !== undefined ) updateData.title=title;
        if(description !== undefined) updateData.description=description;
        if(status !== undefined) updateData.status=status;
        if(priority !== undefined) updateData.priority=priority;
        if(dueDate !== undefined) updateData.dueDate=dueDate;

        if (Object.keys(updateData).length === 0) {
        return res.status(400).json({
            success:false,message: "No valid fields provided for update"
        });
        }
        
        if(!mongoose.Types.ObjectId.isValid(id)){
                return res.status(400).json({success:false,message:"Invalid task ID "})
        }
        const updatedTasks=await Task.findOneAndUpdate({_id:id,owner},updateData,{new:true,runValidators:true})
        if(!updatedTasks){
            return res.status(404).json({success:false,message:"Task not found"})
        }
        return res.status(200).json({"success": true,"message": "Task updated successfully","data": updatedTasks})
    }catch(error){
        if (error.name === "ValidationError") {
        return res.status(400).json({success:false, message: error.message });
        }
        next(error)
    }
}





// ---------------------------------------------------------------

export const deleteTaskById=async(req,res,next)=>{
    try {
        const {id}=req.params;
        const owner=req.user.id;
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({success:false,message:"Invalid ID"});
        }
        const deleteTask=await Task.findOneAndDelete({_id:id,owner});
        if(!deleteTask){
            return res.status(404).json({success:false,message:"Task not found"})
        }
        res.status(200).json({"success": true,"message": "Task deleted successfully",data: deleteTask})
        
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({ success:false,message: error.message });
        }

        next(error)
    }    
}