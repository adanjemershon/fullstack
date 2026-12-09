import Name from '../models/names.js'

export const getNames = async (req, res, next) => {
    try {
       const names = await Name.find();
       res.status(200).json(names)
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}

export const createName = async (req, res, next) => {
    try {
        const {name, course} = req.body;
        const newName = await Name.create({
            name,
            course
        })
        res.status(201).json(newName)
    } catch (error) {
        res.status(400).json({message: error.message})
    }
}

export const updateName = async (req, res, next) => {
    try {
        const updatedName = await Name.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            {
                new: true,
                runValidators: true
            })

            if(!updatedName){
              return res.status(404).json({message: `Name NOT found!`})
            }
            res.status(200).json(updatedName)

    } catch (error) {
        res.status(400).json({message: error.message})
    }
}

export const deleteName = async (req, res, next) => {
    try {
        const deletename = await Name.findByIdAndDelete(req.params.id)
        if(!deletename){
          return res.status(404).json({message: `Name NOT FOUND!`})
        }
        res.status(200).json({message: `Name Deleted successfully!!`})
    } catch (error) {
        res.status(400).json({message: error.message})
    }
}

